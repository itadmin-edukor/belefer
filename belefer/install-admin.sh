#!/usr/bin/env bash
# Belefér telepítése az admin.eselyasikerhez.hu szerverre (nginx + systemd).
# Futtatás a kicsomagolt mappából:  sudo bash install-admin.sh
# Újrafuttatható: frissítéskor ugyanígy, a kulcsot nem kérdezi újra.
set -euo pipefail

PORT="${BELEFER_PORT:-8796}"
APP=/opt/belefer
ENVDIR=/etc/belefer
ENVFILE=$ENVDIR/belefer.env
SNIP=/etc/nginx/snippets/belefer.conf
HOSTNAME_PUBLIC=admin.eselyasikerhez.hu
SRC="$(cd "$(dirname "$0")" && pwd)"

[ "$(id -u)" = 0 ] || { echo "Futtasd így: sudo bash $0"; exit 1; }
command -v node >/dev/null || { echo "Nincs node a szerveren."; exit 1; }
NODE_MAJOR=$(node -p 'process.versions.node.split(".")[0]')
[ "$NODE_MAJOR" -ge 18 ] || { echo "Node 18+ kell (most: $(node -v))."; exit 1; }
command -v npm >/dev/null || { echo "Nincs npm a szerveren."; exit 1; }
command -v nginx >/dev/null || { echo "Nincs nginx a szerveren."; exit 1; }
if ss -tlnH 2>/dev/null | awk '{print $4}' | grep -qE "[:.]$PORT\$" && ! systemctl is-active --quiet belefer; then
  echo "A $PORT port foglalt. Futtasd így: sudo BELEFER_PORT=8797 bash $0"; exit 1
fi

echo "1/5 Fájlok -> $APP"
id belefer >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin belefer
mkdir -p "$APP"
rsync -a --delete --exclude node_modules --exclude '.git' --exclude '*.env' "$SRC"/ "$APP"/ 2>/dev/null || {
  find "$APP" -mindepth 1 -maxdepth 1 ! -name node_modules -exec rm -rf {} +
  (cd "$SRC" && tar --exclude node_modules --exclude .git --exclude '*.env' -cf - .) | (cd "$APP" && tar -xf -)
}
# a böngésző relatív címen hívja az elemzőt (a /belefer/ alatt is működjön)
sed -i 's#window.BELEFER_API = "/api/analyze"#window.BELEFER_API = "api/analyze"#' "$APP/public/index.html"
(cd "$APP" && npm install --omit=dev --no-audit --no-fund --loglevel=error)
chown -R root:root "$APP"; chmod -R a+rX "$APP"

echo "2/5 Beállítások -> $ENVFILE"
mkdir -p "$ENVDIR"
if [ ! -s "$ENVFILE" ]; then
  echo "Másold be az Anthropic API-kulcsot (Esely - Belefer munkaterület), majd Enter."
  echo "A kulcs nem jelenik meg gépelés közben, és csak ebbe a fájlba kerül."
  read -rs -p "Kulcs: " KEY; echo
  case "$KEY" in sk-ant-*) ;; *) echo "Ez nem Anthropic-kulcsnak tűnik (sk-ant-…). Leállok."; exit 1;; esac
  umask 077
  cat > "$ENVFILE" <<EOF
PORT=$PORT
BELEFER_HOST=127.0.0.1
BELEFER_ALLOWED_ORIGIN=https://$HOSTNAME_PUBLIC
BELEFER_MODEL=claude-opus-5-6
BELEFER_DAILY_LIMIT=300
ANTHROPIC_API_KEY=$KEY
EOF
  unset KEY
fi
chown root:belefer "$ENVFILE"; chmod 640 "$ENVFILE"
PORT=$(grep -E '^PORT=' "$ENVFILE" | cut -d= -f2)

echo "3/5 Szolgáltatás (systemd: belefer)"
cat > /etc/systemd/system/belefer.service <<EOF
[Unit]
Description=Belefer (Esely a Sikerhez) - app + fotoelemzes
After=network.target

[Service]
User=belefer
Group=belefer
WorkingDirectory=$APP
EnvironmentFile=$ENVFILE
ExecStart=$(command -v node) server.js
Restart=on-failure
RestartSec=3
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable belefer >/dev/null 2>&1
systemctl restart belefer
sleep 2
curl -fsS "http://127.0.0.1:$PORT/health" >/dev/null || { echo "A szolgáltatás nem indult el:"; journalctl -u belefer -n 30 --no-pager; exit 1; }

echo "4/5 nginx: https://$HOSTNAME_PUBLIC/belefer/"
mkdir -p /etc/nginx/snippets
cat > "$SNIP" <<EOF
# Belefér – lásd /opt/belefer/DEPLOY.md
location = /belefer { return 301 /belefer/; }
location /belefer/ {
    proxy_pass http://127.0.0.1:$PORT/;
    proxy_set_header Host \$host;
    proxy_set_header X-Real-IP \$remote_addr;
    proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto \$scheme;
    client_max_body_size 4m;
    proxy_read_timeout 90s;
}
EOF
CONF=$(grep -rlE "server_name[^;]*\b$HOSTNAME_PUBLIC\b" /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null | head -n1 || true)
[ -n "$CONF" ] || { echo "Nem találom az nginx-beállítást ehhez: $HOSTNAME_PUBLIC. Kézzel tedd be a HTTPS server{} blokkba: include $SNIP;"; exit 1; }
CONF=$(readlink -f "$CONF")
if grep -q "include $SNIP;" "$CONF"; then
  echo "   az include már bent van ($CONF)"
else
  BAK="$CONF.bak-belefer-$(date +%Y%m%d-%H%M%S)"
  cp -a "$CONF" "$BAK"
  python3 - "$CONF" "$SNIP" "$HOSTNAME_PUBLIC" <<'PY'
import re, sys
path, snip, host = sys.argv[1:4]
s = open(path).read()
out, i, n, done = [], 0, len(s), 0
for m in re.finditer(r'\bserver\s*\{', s):
    if m.start() < i: continue
    depth, j = 0, m.end() - 1
    while j < n:
        if s[j] == '{': depth += 1
        elif s[j] == '}':
            depth -= 1
            if depth == 0: break
        j += 1
    block = s[m.start():j + 1]
    if re.search(r'server_name[^;]*\b' + re.escape(host) + r'\b', block) and re.search(r'listen[^;]*443', block):
        block = re.sub(r'(server_name[^;]*;)', r'\1\n    include ' + snip + ';', block, count=1)
        done += 1
    out.append(s[i:m.start()]); out.append(block); i = j + 1
out.append(s[i:])
if done != 1: sys.exit(f"{done} HTTPS blokkot találtam, 1 kellene")
open(path, 'w').write(''.join(out))
PY
  if ! nginx -t 2>/dev/null; then
    cp -a "$BAK" "$CONF"; echo "Az nginx-teszt hibát adott, visszaállítottam: $CONF"; nginx -t || true; exit 1
  fi
  echo "   mentés: $BAK"
fi
nginx -t && systemctl reload nginx

echo "5/5 Ellenőrzés"
sleep 1
if curl -fsS "https://$HOSTNAME_PUBLIC/belefer/api/health" >/dev/null; then
  echo "KÉSZ: https://$HOSTNAME_PUBLIC/belefer/"
else
  echo "A szolgáltatás fut, de kívülről még nem elérhető. Nézd meg: sudo nginx -T | grep -n belefer"
fi
