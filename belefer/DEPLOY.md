# Belefér szerver – telepítés

Státusz: DRAFT · még nincs telepítve. Élő telepítés, AI-fiók és AI-költés csak Norbert jóváhagyásával.

## Mit csinál
Egyetlen végpont: `POST …/analyze` – egy metaadat nélküli JPEG-et (base64) továbbít a Claude API-nak, és ételjavaslatot ad vissza.
- A képet csak a kérés idejére tartja memóriában. Nem menti, nem naplózza. A napló csak időpontot és eredménykódot tartalmaz (pl. `ok`, `rate_limited`).
- A nézet (Életmód / Diab) soha nem jut el ide.
- Csak a beállított oldalról (`BELEFER_ALLOWED_ORIGIN`) fogad kérést.
- Költségvédelem: napi összkeret (`BELEFER_DAILY_LIMIT`, alap 300) és óránkénti keret IP-nként (`BELEFER_PER_IP_HOUR`, alap 20). Az IP csak memóriában, az aktuális órára van meg.

## AI-fiók (Norbert döntése, 2026-12-30)
Az Edukor Anthropic-fiókja használható. Szabály: **külön Belefér-kulcs**, nem egy meglévő Edukor-kulcs újrahasznosítása.
1. Az Anthropic Console-ban (Edukor-fiók) külön munkaterület, pl. „Esely – Belefer”, havi költéskorláttal.
2. Ebben a munkaterületben új API-kulcs. A kulcsot Norbert (vagy a szerver kezelője) teszi közvetlenül a szerver `belefer.env` fájljába – chatbe, e-mailbe, repóba nem kerül.
3. A költés így külön látszik, és a kulcs egy mozdulattal visszavonható.
Adatvédelmi megjegyzés: a képek az Edukor Anthropic-szerződése alapján kerülnek feldolgozásra. Az adatkezelési tájékoztatóban ezt (alapítvány – Edukor – Anthropic szerepek) élesítés előtt rendezni kell.

## Követelmény
Node.js 20 vagy újabb. Egy függőség: `@anthropic-ai/sdk` 1.25.0.

## Beállítás (környezeti változók)
| Változó | Alap | Mire |
|---|---|---|
| `ANTHROPIC_API_KEY` | – | Az alapítvány saját Anthropic-kulcsa. **Soha ne kerüljön fájlba a repóban, gitbe vagy chatbe.** |
| `BELEFER_MODEL` | `claude-opus-5-6` | Modell. Költség/pontosság döntés (lásd lent). |
| `BELEFER_EFFORT` | `low` | Gondolkodási mélység. |
| `BELEFER_ALLOWED_ORIGIN` | `https://belefer.eselyasikerhez.hu` | Az app címe. |
| `BELEFER_DAILY_LIMIT` | `300` | Napi összes elemzés. |
| `BELEFER_PER_IP_HOUR` | `20` | Óránként egy címről. |
| `PORT` | `8790` | Csak 127.0.0.1-en figyel. |

## Futtatás (példa, az admin-szerveren)
```bash
cd /opt/belefer-server && npm ci --omit=dev && npm test
# systemd: EnvironmentFile=/etc/belefer/belefer.env (chmod 600, a repón kívül), ExecStart=/usr/bin/node server.js
```
nginx (az `admin.eselyasikerhez.hu` blokkjába):
```nginx
location /belefer/ {
  client_max_body_size 4m;
  proxy_set_header X-Real-IP $remote_addr;
  proxy_pass http://127.0.0.1:8790/;
}
```
Ellenőrzés: `curl https://admin.eselyasikerhez.hu/belefer/health` → `{"ok":true}`.

Próbamód AI nélkül (helyben): `BELEFER_FAKE=1 BELEFER_ALLOWED_ORIGIN=http://127.0.0.1:8081 node server.js`

## Költség (becslés fotónként, ~1024 px kép, 2026-12 árak)
Számítás: ~3 600 bemeneti token (kép ~1 000 + utasítás és a 117 tételes ételista ~2 600), ~800 kimeneti token (gondolkodással együtt).
| Modell | Ár (be / ki, 1M token) | ~ / fotó | 1000 fotó |
|---|---|---|---|
| claude-opus-5-6 (választott, 12-30) | $4 / $20 | ~$0,03 | ~$30 |
| claude-sonnet-5-6 | $2 / $10 | ~$0,015 | ~$15 |
| claude-haiku-5-5 | $0,10 / $0,50 | ~$0,0008 | ~$0,8 |
A választás a pontossági teszt (README) után. A napi keret a felső korlát.

## Adatvédelem – ellenőrizendő élesítés előtt
- Az Anthropic API-adatmegőrzési szabályai (mennyi ideig, mire) – az app szövege ezt csak általánosan említi. A pontos állítás és az adatkezelési tájékoztató élesítés előtt kell.
- A `claude-opus-5-6` modellhez 30 napos adatmegőrzés szükséges (nulla adatmegőrzés mellett nem elérhető).
