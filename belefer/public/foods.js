// Generálta: tools/build_foods.py – ne szerkeszd kézzel.
// Forrás: USDA FoodData Central SR Legacy (2018-04), public domain. Az alapadagok és a receptek Belefér-becslések.
globalThis.BELEFER_FOODS = [
{
"id": "kifli",
"nev": "Kifli",
"kereso": "kifli,pékáru",
"per100": {
"zsir": 6.47,
"ch": 52.04,
"kcal": 310.0,
"feh": 10.86,
"rost": 2.0
},
"adag": 45,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 172793",
"eredeti": "Rolls, dinner, plain, commercially prepared (includes brown-and-serve)"
},
{
"id": "zsemle",
"nev": "Zsemle",
"kereso": "zsemle,péksütemény",
"per100": {
"rost": 2.3,
"zsir": 4.3,
"ch": 52.7,
"kcal": 293.0,
"feh": 9.9
},
"adag": 60,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 175031",
"eredeti": "Rolls, hard (includes kaiser)"
},
{
"id": "kenyer_feher",
"nev": "Fehér kenyér",
"kereso": "kenyér,fehér",
"per100": {
"rost": 2.7,
"zsir": 3.33,
"ch": 49.42,
"kcal": 266.0,
"feh": 8.85
},
"adag": 35,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 174924",
"eredeti": "Bread, white, commercially prepared (includes soft bread crumbs)"
},
{
"id": "kenyer_teljes",
"nev": "Teljes kiőrlésű kenyér",
"kereso": "barna kenyér,teljes kiőrlésű",
"per100": {
"zsir": 3.5,
"ch": 42.71,
"kcal": 252.0,
"feh": 12.45,
"rost": 6.0
},
"adag": 35,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 172688",
"eredeti": "Bread, whole-wheat, commercially prepared"
},
{
"id": "kenyer_rozs",
"nev": "Rozskenyér",
"kereso": "rozs",
"per100": {
"rost": 5.8,
"kcal": 259.0,
"feh": 8.5,
"zsir": 3.3,
"ch": 48.3
},
"adag": 35,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 172684",
"eredeti": "Bread, rye"
},
{
"id": "rizs_fott",
"nev": "Rizs, főtt",
"kereso": "rizs,köret",
"per100": {
"rost": 0.4,
"feh": 2.69,
"zsir": 0.28,
"ch": 28.17,
"kcal": 130.0
},
"adag": 150,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 168878",
"eredeti": "Rice, white, long-grain, regular, enriched, cooked"
},
{
"id": "rizs_nyers",
"nev": "Rizs, nyers (főzés előtt mérve)",
"kereso": "rizs nyers",
"per100": {
"zsir": 0.66,
"ch": 79.95,
"kcal": 365.0,
"feh": 7.13,
"rost": 1.3
},
"adag": 60,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 168877",
"eredeti": "Rice, white, long-grain, regular, raw, enriched"
},
{
"id": "krumpli_fott",
"nev": "Főtt burgonya",
"kereso": "krumpli,burgonya",
"per100": {
"ch": 20.01,
"kcal": 86.0,
"zsir": 0.1,
"feh": 1.71,
"rost": 1.8
},
"adag": 200,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 170440",
"eredeti": "Potatoes, boiled, cooked without skin, flesh, without salt"
},
{
"id": "krumplipure",
"nev": "Burgonyapüré (tejjel, vajjal)",
"kereso": "püré,krumplipüré",
"per100": {
"zsir": 4.22,
"ch": 16.81,
"kcal": 113.0,
"feh": 1.86,
"rost": 1.5
},
"adag": 200,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 168555",
"eredeti": "Potatoes, mashed, home-prepared, whole milk and butter added"
},
{
"id": "hasab",
"nev": "Hasábburgonya",
"kereso": "sült krumpli,hasábburgonya",
"per100": {
"zsir": 14.04,
"ch": 37.2,
"kcal": 289.0,
"feh": 3.49,
"rost": 3.9
},
"adag": 150,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169836",
"eredeti": "Restaurant, family style, french fries"
},
{
"id": "teszta_fott",
"nev": "Tészta, főtt",
"kereso": "tészta,spagetti,makaróni",
"per100": {
"zsir": 0.93,
"feh": 5.8,
"ch": 30.86,
"kcal": 158.0,
"rost": 1.8
},
"adag": 180,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169737",
"eredeti": "Pasta, cooked, enriched, without added salt"
},
{
"id": "teszta_szaraz",
"nev": "Tészta, száraz (főzés előtt mérve)",
"kereso": "tészta száraz",
"per100": {
"ch": 74.67,
"kcal": 371.0,
"zsir": 1.51,
"rost": 3.2,
"feh": 13.04
},
"adag": 80,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169736",
"eredeti": "Pasta, dry, enriched"
},
{
"id": "nokedli",
"nev": "Nokedli / tojásos tészta, főtt",
"kereso": "nokedli,galuska",
"per100": {
"ch": 25.16,
"kcal": 138.0,
"zsir": 2.07,
"feh": 4.54,
"rost": 1.2
},
"adag": 180,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169732",
"eredeti": "Noodles, egg, enriched, cooked"
},
{
"id": "karaj_nyers",
"nev": "Sertéskaraj, nyers",
"kereso": "karaj,sertés",
"per100": {
"zsir": 12.58,
"ch": 0.0,
"kcal": 198.0,
"rost": 0.0,
"feh": 19.74
},
"adag": 120,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 167818",
"eredeti": "Pork, fresh, loin, whole, separable lean and fat, raw"
},
{
"id": "karaj_sult",
"nev": "Sertéskaraj, sült",
"kereso": "karaj sült,sertéssült",
"per100": {
"rost": 0.0,
"feh": 27.09,
"zsir": 14.65,
"ch": 0.0,
"kcal": 248.0
},
"adag": 120,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 167821",
"eredeti": "Pork, fresh, loin, whole, separable lean and fat, cooked, roasted"
},
{
"id": "csirkemell",
"nev": "Csirkemell, sült",
"kereso": "csirke,csirkemell",
"per100": {
"zsir": 3.57,
"ch": 0.0,
"kcal": 165.0,
"feh": 31.02,
"rost": 0.0
},
"adag": 130,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 171477",
"eredeti": "Chicken, broilers or fryers, breast, meat only, cooked, roasted"
},
{
"id": "csirkecomb",
"nev": "Csirkecomb hús, sült",
"kereso": "csirkecomb",
"per100": {
"feh": 24.76,
"zsir": 8.15,
"kcal": 179.0,
"ch": 0.0,
"rost": 0.0
},
"adag": 120,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 172388",
"eredeti": "Chicken, broilers or fryers, thigh, meat only, cooked, roasted"
},
{
"id": "daralt_marha",
"nev": "Darált marhahús, nyers",
"kereso": "darált hús,marha",
"per100": {
"rost": 0.0,
"feh": 17.17,
"zsir": 20.0,
"ch": 0.0,
"kcal": 254.0
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 174036",
"eredeti": "Beef, ground, 80% lean meat / 20% fat, raw"
},
{
"id": "kolbasz",
"nev": "Füstölt kolbász",
"kereso": "kolbász",
"per100": {
"zsir": 28.23,
"rost": 0.0,
"feh": 11.98,
"ch": 0.94,
"kcal": 309.0
},
"adag": 50,
"adagNev": "1 darab",
"forras": "USDA FoodData Central, SR Legacy, FDC 174584",
"eredeti": "Sausage, smoked link sausage, pork"
},
{
"id": "virsli",
"nev": "Virsli",
"kereso": "virsli,hot dog",
"per100": {
"zsir": 23.68,
"ch": 0.28,
"kcal": 269.0,
"feh": 12.81,
"rost": 0.1
},
"adag": 50,
"adagNev": "1 szál",
"forras": "USDA FoodData Central, SR Legacy, FDC 172964",
"eredeti": "Frankfurter, pork"
},
{
"id": "parizsi",
"nev": "Párizsi",
"kereso": "párizsi,felvágott",
"per100": {
"zsir": 19.87,
"ch": 0.73,
"kcal": 247.0,
"rost": 0.0,
"feh": 15.3
},
"adag": 20,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 173856",
"eredeti": "Bologna, pork"
},
{
"id": "sonka",
"nev": "Sonka (szeletelt)",
"kereso": "sonka,felvágott",
"per100": {
"rost": 1.3,
"zsir": 8.8,
"ch": 3.63,
"kcal": 164.0,
"feh": 16.6
},
"adag": 20,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 173864",
"eredeti": "Ham, sliced, regular (approximately 11% fat)"
},
{
"id": "szalami",
"nev": "Szalámi",
"kereso": "szalámi,téliszalámi",
"per100": {
"feh": 22.58,
"rost": 0.0,
"zsir": 33.72,
"ch": 1.6,
"kcal": 407.0
},
"adag": 10,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 172938",
"eredeti": "Salami, dry or hard, pork"
},
{
"id": "tojas",
"nev": "Tojás, nyers",
"kereso": "tojás",
"per100": {
"kcal": 143.0,
"feh": 12.56,
"zsir": 9.51,
"ch": 0.72,
"rost": 0.0
},
"adag": 50,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 171287",
"eredeti": "Egg, whole, raw, fresh"
},
{
"id": "tojas_fott",
"nev": "Főtt tojás",
"kereso": "főtt tojás,kemény tojás",
"per100": {
"rost": 0.0,
"kcal": 155.0,
"feh": 12.58,
"zsir": 10.61,
"ch": 1.12
},
"adag": 50,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 173424",
"eredeti": "Egg, whole, cooked, hard-boiled"
},
{
"id": "tej",
"nev": "Tej (2%)",
"kereso": "tej",
"per100": {
"feh": 3.3,
"rost": 0.0,
"ch": 4.8,
"kcal": 50.0,
"zsir": 1.98
},
"adag": 250,
"adagNev": "1 pohár",
"forras": "USDA FoodData Central, SR Legacy, FDC 171267",
"eredeti": "Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D"
},
{
"id": "tejfol",
"nev": "Tejföl",
"kereso": "tejföl",
"per100": {
"feh": 2.44,
"zsir": 19.35,
"ch": 4.63,
"kcal": 198.0,
"rost": 0.0
},
"adag": 30,
"adagNev": "2 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 171257",
"eredeti": "Cream, sour, cultured"
},
{
"id": "turo",
"nev": "Túró (közelítés: zsírszegény cottage cheese)",
"kereso": "túró",
"per100": {
"zsir": 2.27,
"ch": 4.76,
"kcal": 81.0,
"feh": 10.45,
"rost": 0.0
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 172182",
"eredeti": "Cheese, cottage, lowfat, 2% milkfat"
},
{
"id": "sajt",
"nev": "Félkemény sajt (gouda/trappista)",
"kereso": "sajt,trappista,gouda",
"per100": {
"kcal": 356.0,
"rost": 0.0,
"feh": 24.94,
"zsir": 27.44,
"ch": 2.22
},
"adag": 20,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 171241",
"eredeti": "Cheese, gouda"
},
{
"id": "joghurt",
"nev": "Natúr joghurt",
"kereso": "joghurt",
"per100": {
"kcal": 61.0,
"feh": 3.47,
"rost": 0.0,
"zsir": 3.25,
"ch": 4.66
},
"adag": 150,
"adagNev": "1 pohár",
"forras": "USDA FoodData Central, SR Legacy, FDC 171284",
"eredeti": "Yogurt, plain, whole milk"
},
{
"id": "vaj",
"nev": "Vaj",
"kereso": "vaj",
"per100": {
"rost": 0.0,
"kcal": 717.0,
"zsir": 81.11,
"ch": 0.06,
"feh": 0.85
},
"adag": 10,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 173410",
"eredeti": "Butter, salted"
},
{
"id": "krem_sajt",
"nev": "Krémsajt",
"kereso": "krémsajt,kenhető sajt",
"per100": {
"feh": 6.15,
"zsir": 34.44,
"ch": 5.52,
"kcal": 350.0,
"rost": 0.0
},
"adag": 20,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 173418",
"eredeti": "Cheese, cream"
},
{
"id": "paradicsom",
"nev": "Paradicsom",
"kereso": "paradicsom",
"per100": {
"ch": 3.89,
"kcal": 18.0,
"zsir": 0.2,
"rost": 1.2,
"feh": 0.88
},
"adag": 120,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 170457",
"eredeti": "Tomatoes, red, ripe, raw, year round average"
},
{
"id": "uborka",
"nev": "Uborka",
"kereso": "uborka",
"per100": {
"ch": 3.63,
"kcal": 15.0,
"zsir": 0.11,
"rost": 0.5,
"feh": 0.65
},
"adag": 100,
"adagNev": "fél db",
"forras": "USDA FoodData Central, SR Legacy, FDC 168409",
"eredeti": "Cucumber, with peel, raw"
},
{
"id": "paprika",
"nev": "Zöldpaprika",
"kereso": "paprika,tv paprika",
"per100": {
"zsir": 0.17,
"feh": 0.86,
"rost": 1.7,
"ch": 4.64,
"kcal": 20.0
},
"adag": 70,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 170427",
"eredeti": "Peppers, sweet, green, raw"
},
{
"id": "hagyma",
"nev": "Vöröshagyma",
"kereso": "hagyma",
"per100": {
"zsir": 0.1,
"ch": 9.34,
"kcal": 40.0,
"feh": 1.1,
"rost": 1.7
},
"adag": 50,
"adagNev": "fél fej",
"forras": "USDA FoodData Central, SR Legacy, FDC 170000",
"eredeti": "Onions, raw"
},
{
"id": "repa",
"nev": "Sárgarépa",
"kereso": "répa,sárgarépa",
"per100": {
"feh": 0.93,
"zsir": 0.24,
"ch": 9.58,
"kcal": 41.0,
"rost": 2.8
},
"adag": 60,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 170393",
"eredeti": "Carrots, raw"
},
{
"id": "kaposzta",
"nev": "Fejes káposzta",
"kereso": "káposzta",
"per100": {
"zsir": 0.1,
"ch": 5.8,
"kcal": 25.0,
"feh": 1.28,
"rost": 2.5
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169975",
"eredeti": "Cabbage, raw"
},
{
"id": "salata",
"nev": "Fejes saláta",
"kereso": "saláta",
"per100": {
"rost": 1.3,
"ch": 2.87,
"kcal": 15.0,
"feh": 1.36,
"zsir": 0.15
},
"adag": 40,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169249",
"eredeti": "Lettuce, green leaf, raw"
},
{
"id": "tok",
"nev": "Tök (cukkini/főzeléktök)",
"kereso": "tök,cukkini",
"per100": {
"zsir": 0.18,
"rost": 1.1,
"ch": 3.35,
"kcal": 16.0,
"feh": 1.21
},
"adag": 150,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 170487",
"eredeti": "Squash, summer, all varieties, raw"
},
{
"id": "borso",
"nev": "Zöldborsó, főtt",
"kereso": "borsó",
"per100": {
"ch": 14.26,
"feh": 5.15,
"zsir": 0.27,
"rost": 4.5,
"kcal": 78.0
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 170017",
"eredeti": "Peas, green, frozen, cooked, boiled, drained, without salt"
},
{
"id": "spenot",
"nev": "Spenót, főtt",
"kereso": "spenót",
"per100": {
"ch": 3.75,
"zsir": 0.26,
"feh": 2.97,
"rost": 2.4,
"kcal": 23.0
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 168463",
"eredeti": "Spinach, cooked, boiled, drained, without salt"
},
{
"id": "lencse",
"nev": "Lencse, főtt",
"kereso": "lencse",
"per100": {
"ch": 20.13,
"kcal": 116.0,
"feh": 9.02,
"rost": 7.9,
"zsir": 0.38
},
"adag": 150,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 172421",
"eredeti": "Lentils, mature seeds, cooked, boiled, without salt"
},
{
"id": "bab",
"nev": "Vörösbab, főtt",
"kereso": "bab",
"per100": {
"kcal": 127.0,
"zsir": 0.5,
"ch": 22.8,
"feh": 8.67,
"rost": 6.4
},
"adag": 150,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 173740",
"eredeti": "Beans, kidney, all types, mature seeds, cooked, boiled, without salt"
},
{
"id": "savanyu_uborka",
"nev": "Savanyú uborka",
"kereso": "savanyúság,csemege uborka",
"per100": {
"zsir": 0.3,
"ch": 2.41,
"feh": 0.5,
"rost": 1.0,
"kcal": 12.0
},
"adag": 50,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 168558",
"eredeti": "Pickles, cucumber, dill or kosher dill"
},
{
"id": "savanyu_kaposzta",
"nev": "Savanyú káposzta",
"kereso": "savanyú káposzta",
"per100": {
"rost": 2.9,
"ch": 4.28,
"kcal": 19.0,
"zsir": 0.14,
"feh": 0.91
},
"adag": 80,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169279",
"eredeti": "Sauerkraut, canned, solids and liquids"
},
{
"id": "alma",
"nev": "Alma",
"kereso": "alma",
"per100": {
"ch": 13.81,
"kcal": 52.0,
"zsir": 0.17,
"rost": 2.4,
"feh": 0.26
},
"adag": 180,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 171688",
"eredeti": "Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)"
},
{
"id": "banan",
"nev": "Banán (hámozva)",
"kereso": "banán",
"per100": {
"ch": 22.84,
"kcal": 89.0,
"rost": 2.6,
"feh": 1.09,
"zsir": 0.33
},
"adag": 120,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 173944",
"eredeti": "Bananas, raw"
},
{
"id": "narancs",
"nev": "Narancs (hámozva)",
"kereso": "narancs",
"per100": {
"zsir": 0.12,
"ch": 11.75,
"kcal": 47.0,
"rost": 2.4,
"feh": 0.94
},
"adag": 150,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 169097",
"eredeti": "Oranges, raw, all commercial varieties"
},
{
"id": "szolo",
"nev": "Szőlő",
"kereso": "szőlő",
"per100": {
"zsir": 0.16,
"feh": 0.72,
"rost": 0.9,
"ch": 18.1,
"kcal": 69.0
},
"adag": 100,
"adagNev": "1 fürt",
"forras": "USDA FoodData Central, SR Legacy, FDC 174683",
"eredeti": "Grapes, red or green (European type, such as Thompson seedless), raw"
},
{
"id": "liszt",
"nev": "Búzaliszt",
"kereso": "liszt",
"per100": {
"rost": 2.7,
"feh": 10.33,
"zsir": 0.98,
"ch": 76.31,
"kcal": 364.0
},
"adag": 30,
"adagNev": "2 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 168894",
"eredeti": "Wheat flour, white, all-purpose, enriched, bleached"
},
{
"id": "morzsa",
"nev": "Zsemlemorzsa",
"kereso": "morzsa",
"per100": {
"zsir": 5.3,
"feh": 13.35,
"rost": 4.5,
"ch": 71.98,
"kcal": 395.0
},
"adag": 15,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 174928",
"eredeti": "Bread, crumbs, dry, grated, plain"
},
{
"id": "olaj",
"nev": "Napraforgóolaj",
"kereso": "olaj,étolaj",
"per100": {
"rost": 0.0,
"feh": 0.0,
"zsir": 100.0,
"ch": 0.0,
"kcal": 884.0
},
"adag": 10,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 171025",
"eredeti": "Oil, sunflower, linoleic, (approx. 65%)"
},
{
"id": "zsir",
"nev": "Sertészsír",
"kereso": "zsír",
"per100": {
"kcal": 902.0,
"feh": 0.0,
"rost": 0.0,
"zsir": 100.0,
"ch": 0.0
},
"adag": 10,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 171401",
"eredeti": "Lard"
},
{
"id": "cukor",
"nev": "Kristálycukor",
"kereso": "cukor",
"per100": {
"feh": 0.0,
"zsir": 0.0,
"kcal": 387.0,
"ch": 99.98,
"rost": 0.0
},
"adag": 5,
"adagNev": "1 teáskanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 169655",
"eredeti": "Sugars, granulated"
},
{
"id": "mez",
"nev": "Méz",
"kereso": "méz",
"per100": {
"feh": 0.3,
"rost": 0.2,
"zsir": 0.0,
"ch": 82.4,
"kcal": 304.0
},
"adag": 20,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 169640",
"eredeti": "Honey"
},
{
"id": "lekvar",
"nev": "Lekvár",
"kereso": "lekvár,dzsem",
"per100": {
"feh": 0.37,
"zsir": 0.07,
"rost": 1.1,
"ch": 68.86,
"kcal": 278.0
},
"adag": 20,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 169641",
"eredeti": "Jams and preserves"
},
{
"id": "lazac",
"nev": "Lazacfilé, sült",
"kereso": "lazac,hal",
"per100": {
"zsir": 12.35,
"ch": 0.0,
"feh": 22.1,
"rost": 0.0,
"kcal": 206.0
},
"adag": 120,
"adagNev": "1 filé",
"forras": "USDA FoodData Central, SR Legacy, FDC 175168",
"eredeti": "Fish, salmon, Atlantic, farmed, cooked, dry heat"
},
{
"id": "tonhal",
"nev": "Tonhalkonzerv, vízben (lecsepegtetve)",
"kereso": "tonhal,konzerv",
"per100": {
"zsir": 0.96,
"kcal": 86.0,
"feh": 19.44,
"rost": 0.0,
"ch": 0.0
},
"adag": 80,
"adagNev": "1 doboz",
"forras": "USDA FoodData Central, SR Legacy, FDC 173709",
"eredeti": "Fish, tuna, light, canned in water, drained solids (Includes foods for USDA's Food Distribution Program)"
},
{
"id": "tokehal",
"nev": "Tőkehal / fehér hal, sült",
"kereso": "hal,tőkehal,hekk",
"per100": {
"kcal": 105.0,
"zsir": 0.86,
"ch": 0.0,
"feh": 22.83,
"rost": 0.0
},
"adag": 120,
"adagNev": "1 filé",
"forras": "USDA FoodData Central, SR Legacy, FDC 171956",
"eredeti": "Fish, cod, Atlantic, cooked, dry heat"
},
{
"id": "pulykamell",
"nev": "Pulykamell, sült",
"kereso": "pulyka,pulykamell",
"per100": {
"feh": 30.13,
"zsir": 2.08,
"kcal": 147.0,
"rost": 0.0,
"ch": 0.0
},
"adag": 120,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 171496",
"eredeti": "Turkey, whole, breast, meat only, cooked, roasted"
},
{
"id": "marha_sult",
"nev": "Darált marhahús, sült (fasírt, burger)",
"kereso": "marha,burger,fasírt",
"per100": {
"rost": 0.0,
"feh": 25.93,
"zsir": 15.41,
"kcal": 250.0,
"ch": 0.0
},
"adag": 100,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 174032",
"eredeti": "Beef, ground, 85% lean meat / 15% fat, patty, cooked, broiled"
},
{
"id": "tofu",
"nev": "Tofu",
"kereso": "tofu",
"per100": {
"rost": 2.3,
"ch": 2.78,
"kcal": 144.0,
"feh": 17.27,
"zsir": 8.72
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 172475",
"eredeti": "Tofu, raw, firm, prepared with calcium sulfate"
},
{
"id": "avokado",
"nev": "Avokádó",
"kereso": "avokádó",
"per100": {
"feh": 2.0,
"rost": 6.7,
"zsir": 14.66,
"ch": 8.53,
"kcal": 160.0
},
"adag": 70,
"adagNev": "fél db",
"forras": "USDA FoodData Central, SR Legacy, FDC 171705",
"eredeti": "Avocados, raw, all commercial varieties"
},
{
"id": "edamame",
"nev": "Edamame (zöld szójabab)",
"kereso": "edamame,szójabab",
"per100": {
"zsir": 5.2,
"rost": 5.2,
"ch": 8.91,
"kcal": 121.0,
"feh": 11.91
},
"adag": 60,
"adagNev": "1 marék",
"forras": "USDA FoodData Central, SR Legacy, FDC 168411",
"eredeti": "Edamame, frozen, prepared"
},
{
"id": "retek",
"nev": "Retek",
"kereso": "retek",
"per100": {
"ch": 3.4,
"kcal": 16.0,
"feh": 0.68,
"rost": 1.6,
"zsir": 0.1
},
"adag": 40,
"adagNev": "4 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 169276",
"eredeti": "Radishes, raw"
},
{
"id": "mikrozold",
"nev": "Csíra / mikrozöld (közelítés: zöldsaláta)",
"kereso": "csíra,mikrozöld",
"per100": {
"rost": 1.3,
"ch": 2.87,
"kcal": 15.0,
"feh": 1.36,
"zsir": 0.15
},
"adag": 10,
"adagNev": "1 marék",
"forras": "USDA FoodData Central, SR Legacy, FDC 169249",
"eredeti": "Lettuce, green leaf, raw"
},
{
"id": "salata_zold",
"nev": "Zöldsaláta",
"kereso": "saláta,fejes saláta,jégsaláta",
"per100": {
"rost": 1.3,
"ch": 2.87,
"kcal": 15.0,
"feh": 1.36,
"zsir": 0.15
},
"adag": 50,
"adagNev": "1 marék",
"forras": "USDA FoodData Central, SR Legacy, FDC 169249",
"eredeti": "Lettuce, green leaf, raw"
},
{
"id": "spenot_nyers",
"nev": "Spenót, nyers",
"kereso": "spenót,bébispenót",
"per100": {
"feh": 2.86,
"rost": 2.2,
"zsir": 0.39,
"ch": 3.63,
"kcal": 23.0
},
"adag": 30,
"adagNev": "1 marék",
"forras": "USDA FoodData Central, SR Legacy, FDC 168462",
"eredeti": "Spinach, raw"
},
{
"id": "brokkoli",
"nev": "Brokkoli, főtt",
"kereso": "brokkoli",
"per100": {
"zsir": 0.41,
"rost": 3.3,
"feh": 2.38,
"ch": 7.18,
"kcal": 35.0
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169967",
"eredeti": "Broccoli, cooked, boiled, drained, without salt"
},
{
"id": "karfiol",
"nev": "Karfiol, főtt",
"kereso": "karfiol",
"per100": {
"ch": 4.11,
"kcal": 23.0,
"rost": 2.3,
"feh": 1.84,
"zsir": 0.45
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 170397",
"eredeti": "Cauliflower, cooked, boiled, drained, without salt"
},
{
"id": "zoldbab",
"nev": "Zöldbab, főtt",
"kereso": "zöldbab",
"per100": {
"ch": 7.88,
"kcal": 35.0,
"rost": 3.2,
"feh": 1.89,
"zsir": 0.28
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169141",
"eredeti": "Beans, snap, green, cooked, boiled, drained, without salt"
},
{
"id": "kukorica",
"nev": "Csemegekukorica (konzerv)",
"kereso": "kukorica",
"per100": {
"zsir": 1.22,
"ch": 14.34,
"kcal": 67.0,
"rost": 2.0,
"feh": 2.29
},
"adag": 60,
"adagNev": "3 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 169214",
"eredeti": "Corn, sweet, yellow, canned, whole kernel, drained solids"
},
{
"id": "gomba",
"nev": "Gomba (csiperke), nyers",
"kereso": "gomba,csiperke",
"per100": {
"rost": 1.0,
"zsir": 0.34,
"feh": 3.09,
"ch": 3.26,
"kcal": 22.0
},
"adag": 70,
"adagNev": "1 marék",
"forras": "USDA FoodData Central, SR Legacy, FDC 169251",
"eredeti": "Mushrooms, white, raw"
},
{
"id": "cukkini",
"nev": "Cukkini",
"kereso": "cukkini",
"per100": {
"zsir": 0.32,
"ch": 3.11,
"kcal": 17.0,
"rost": 1.0,
"feh": 1.21
},
"adag": 100,
"adagNev": "fél db",
"forras": "USDA FoodData Central, SR Legacy, FDC 169291",
"eredeti": "Squash, summer, zucchini, includes skin, raw"
},
{
"id": "sargarepa_nyers",
"nev": "Sárgarépa, nyers",
"kereso": "répa,sárgarépa",
"per100": {
"feh": 0.93,
"zsir": 0.24,
"ch": 9.58,
"kcal": 41.0,
"rost": 2.8
},
"adag": 60,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 170393",
"eredeti": "Carrots, raw"
},
{
"id": "karalabe",
"nev": "Karalábé",
"kereso": "karalábé",
"per100": {
"kcal": 27.0,
"zsir": 0.1,
"feh": 1.7,
"rost": 3.6,
"ch": 6.2
},
"adag": 100,
"adagNev": "fél db",
"forras": "USDA FoodData Central, SR Legacy, FDC 168424",
"eredeti": "Kohlrabi, raw"
},
{
"id": "edesburgonya",
"nev": "Édesburgonya, sült",
"kereso": "édesburgonya,batáta",
"per100": {
"ch": 20.71,
"kcal": 90.0,
"zsir": 0.15,
"rost": 3.3,
"feh": 2.01
},
"adag": 150,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 168483",
"eredeti": "Sweet potato, cooked, baked in skin, flesh, without salt"
},
{
"id": "csicseri",
"nev": "Csicseriborsó, főtt",
"kereso": "csicseri,csicseriborsó,humusz",
"per100": {
"rost": 7.6,
"ch": 27.42,
"kcal": 164.0,
"zsir": 2.59,
"feh": 8.86
},
"adag": 100,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 173757",
"eredeti": "Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt"
},
{
"id": "bulgur",
"nev": "Bulgur, főtt",
"kereso": "bulgur",
"per100": {
"rost": 4.5,
"feh": 3.08,
"zsir": 0.24,
"ch": 18.58,
"kcal": 83.0
},
"adag": 150,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 170287",
"eredeti": "Bulgur, cooked"
},
{
"id": "kuszkusz",
"nev": "Kuszkusz, főtt",
"kereso": "kuszkusz",
"per100": {
"zsir": 0.16,
"ch": 23.22,
"kcal": 112.0,
"rost": 1.4,
"feh": 3.79
},
"adag": 150,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 169700",
"eredeti": "Couscous, cooked"
},
{
"id": "quinoa",
"nev": "Quinoa, főtt",
"kereso": "quinoa,kinoa",
"per100": {
"feh": 4.4,
"rost": 2.8,
"zsir": 1.92,
"ch": 21.3,
"kcal": 120.0
},
"adag": 150,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 168917",
"eredeti": "Quinoa, cooked"
},
{
"id": "zabpehely",
"nev": "Zabpehely (száraz)",
"kereso": "zab,zabpehely,zabkása",
"per100": {
"rost": 10.1,
"zsir": 6.52,
"ch": 67.7,
"kcal": 379.0,
"feh": 13.15
},
"adag": 40,
"adagNev": "4 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 173904",
"eredeti": "Cereals, oats, regular and quick, not fortified, dry"
},
{
"id": "granola",
"nev": "Granola / müzli",
"kereso": "müzli,granola",
"per100": {
"zsir": 24.31,
"ch": 53.88,
"feh": 13.67,
"rost": 8.9,
"kcal": 489.0
},
"adag": 50,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 171646",
"eredeti": "Cereals ready-to-eat, granola, homemade"
},
{
"id": "puffasztott_rizs",
"nev": "Puffasztott rizs (rizsszelet)",
"kereso": "rizsszelet,puffasztott",
"per100": {
"ch": 81.1,
"kcal": 392.0,
"zsir": 4.3,
"rost": 4.2,
"feh": 7.1
},
"adag": 9,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 168107",
"eredeti": "Rice cake, cracker (include hain mini rice cakes)"
},
{
"id": "palacsinta",
"nev": "Palacsinta (töltelék nélkül)",
"kereso": "palacsinta",
"per100": {
"feh": 6.4,
"zsir": 9.7,
"ch": 28.3,
"kcal": 227.0,
"rost": 0
},
"adag": 50,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 175009",
"eredeti": "Pancakes, plain, prepared from recipe"
},
{
"id": "pizza",
"nev": "Sajtos pizza",
"kereso": "pizza",
"per100": {
"zsir": 12.28,
"feh": 10.36,
"rost": 2.2,
"ch": 29.02,
"kcal": 268.0
},
"adag": 110,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 170317",
"eredeti": "Pizza, cheese topping, regular crust, frozen, cooked"
},
{
"id": "kroasszon",
"nev": "Vajas kroasszon",
"kereso": "kroasszon,croissant",
"per100": {
"rost": 2.6,
"feh": 8.2,
"zsir": 21.0,
"ch": 45.8,
"kcal": 406.0
},
"adag": 55,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 174987",
"eredeti": "Croissants, butter"
},
{
"id": "turos_tejfolos_sutemeny",
"nev": "Túrós péksütemény (közelítés: dán túrós)",
"kereso": "túrós,péksütemény,túrós táska",
"per100": {
"rost": 1.0,
"feh": 8.0,
"zsir": 21.9,
"ch": 37.2,
"kcal": 374.0
},
"adag": 90,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 172754",
"eredeti": "Danish pastry, cheese"
},
{
"id": "keksz",
"nev": "Vajas keksz",
"kereso": "keksz,háztartási keksz",
"per100": {
"rost": 0.8,
"feh": 6.1,
"zsir": 18.8,
"ch": 68.9,
"kcal": 467.0
},
"adag": 8,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 174950",
"eredeti": "Cookies, butter, commercially prepared, enriched"
},
{
"id": "csoki",
"nev": "Tejcsokoládé",
"kereso": "csoki,csokoládé",
"per100": {
"zsir": 29.66,
"rost": 3.4,
"feh": 7.65,
"ch": 59.4,
"kcal": 535.0
},
"adag": 20,
"adagNev": "1 kocka sor",
"forras": "USDA FoodData Central, SR Legacy, FDC 167587",
"eredeti": "Candies, milk chocolate"
},
{
"id": "fagyi",
"nev": "Vaníliafagylalt",
"kereso": "fagyi,fagylalt",
"per100": {
"rost": 0.7,
"ch": 23.6,
"kcal": 207.0,
"zsir": 11.0,
"feh": 3.5
},
"adag": 70,
"adagNev": "1 gombóc",
"forras": "USDA FoodData Central, SR Legacy, FDC 167575",
"eredeti": "Ice creams, vanilla"
},
{
"id": "mozzarella",
"nev": "Mozzarella",
"kereso": "mozzarella",
"per100": {
"feh": 22.17,
"zsir": 22.14,
"ch": 2.4,
"kcal": 299.0,
"rost": 0.0
},
"adag": 60,
"adagNev": "fél golyó",
"forras": "USDA FoodData Central, SR Legacy, FDC 170845",
"eredeti": "Cheese, mozzarella, whole milk"
},
{
"id": "feta",
"nev": "Feta",
"kereso": "feta,juhsajt",
"per100": {
"zsir": 21.49,
"ch": 3.88,
"kcal": 265.0,
"feh": 14.21,
"rost": 0.0
},
"adag": 30,
"adagNev": "1 adag",
"forras": "USDA FoodData Central, SR Legacy, FDC 173420",
"eredeti": "Cheese, feta"
},
{
"id": "tejszin",
"nev": "Tejszín (habtejszín)",
"kereso": "tejszín,hab",
"per100": {
"zsir": 36.08,
"kcal": 340.0,
"feh": 2.84,
"rost": 0.0,
"ch": 2.84
},
"adag": 15,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 170859",
"eredeti": "Cream, fluid, heavy whipping"
},
{
"id": "kefir",
"nev": "Kefir",
"kereso": "kefir",
"per100": {
"feh": 3.79,
"rost": 0.0,
"zsir": 1.02,
"ch": 4.77,
"kcal": 43.0
},
"adag": 250,
"adagNev": "1 pohár",
"forras": "USDA FoodData Central, SR Legacy, FDC 170904",
"eredeti": "Kefir, lowfat, plain, LIFEWAY"
},
{
"id": "dio",
"nev": "Dió",
"kereso": "dió",
"per100": {
"ch": 13.71,
"kcal": 654.0,
"feh": 15.23,
"rost": 6.7,
"zsir": 65.21
},
"adag": 15,
"adagNev": "1 marék",
"forras": "USDA FoodData Central, SR Legacy, FDC 170187",
"eredeti": "Nuts, walnuts, english"
},
{
"id": "mandula",
"nev": "Mandula",
"kereso": "mandula",
"per100": {
"feh": 21.15,
"rost": 12.5,
"zsir": 49.93,
"ch": 21.55,
"kcal": 579.0
},
"adag": 15,
"adagNev": "1 marék",
"forras": "USDA FoodData Central, SR Legacy, FDC 170567",
"eredeti": "Nuts, almonds"
},
{
"id": "napraforgomag",
"nev": "Napraforgómag",
"kereso": "napraforgó,mag",
"per100": {
"feh": 20.78,
"rost": 8.6,
"zsir": 51.46,
"ch": 20.0,
"kcal": 584.0
},
"adag": 10,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 170562",
"eredeti": "Seeds, sunflower seed kernels, dried"
},
{
"id": "tokmag",
"nev": "Tökmag",
"kereso": "tökmag",
"per100": {
"ch": 10.71,
"kcal": 559.0,
"feh": 30.23,
"rost": 6.0,
"zsir": 49.05
},
"adag": 10,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 170556",
"eredeti": "Seeds, pumpkin and squash seed kernels, dried"
},
{
"id": "szezammag",
"nev": "Szezámmag",
"kereso": "szezám",
"per100": {
"feh": 17.73,
"rost": 11.8,
"zsir": 49.67,
"ch": 23.45,
"kcal": 573.0
},
"adag": 5,
"adagNev": "1 teáskanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 170150",
"eredeti": "Seeds, sesame seeds, whole, dried"
},
{
"id": "mogyorovaj",
"nev": "Mogyoróvaj",
"kereso": "mogyoróvaj",
"per100": {
"feh": 22.21,
"rost": 5.0,
"zsir": 51.36,
"ch": 22.31,
"kcal": 598.0
},
"adag": 15,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 172470",
"eredeti": "Peanut butter, smooth style, without salt"
},
{
"id": "majonez",
"nev": "Majonéz",
"kereso": "majonéz",
"per100": {
"feh": 0.96,
"zsir": 74.85,
"ch": 0.57,
"kcal": 680.0,
"rost": 0.0
},
"adag": 15,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 171009",
"eredeti": "Salad dressing, mayonnaise, regular"
},
{
"id": "ketchup",
"nev": "Ketchup",
"kereso": "ketchup",
"per100": {
"feh": 1.04,
"rost": 0.3,
"zsir": 0.1,
"ch": 27.4,
"kcal": 101.0
},
"adag": 15,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 168556",
"eredeti": "Catsup"
},
{
"id": "mustar",
"nev": "Mustár",
"kereso": "mustár",
"per100": {
"feh": 3.74,
"rost": 4.0,
"zsir": 3.34,
"ch": 5.83,
"kcal": 60.0
},
"adag": 10,
"adagNev": "1 teáskanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 172234",
"eredeti": "Mustard, prepared, yellow"
},
{
"id": "szojaszosz",
"nev": "Szójaszósz",
"kereso": "szójaszósz",
"per100": {
"zsir": 0.57,
"ch": 4.93,
"feh": 8.14,
"kcal": 53.0,
"rost": 0.8
},
"adag": 10,
"adagNev": "1 evőkanál",
"forras": "USDA FoodData Central, SR Legacy, FDC 174277",
"eredeti": "Soy sauce made from soy and wheat (shoyu)"
},
{
"id": "csemege_uborka",
"nev": "Csemegeuborka (savanyú)",
"kereso": "csemegeuborka,savanyúság",
"per100": {
"zsir": 0.3,
"ch": 2.41,
"feh": 0.5,
"rost": 1.0,
"kcal": 12.0
},
"adag": 40,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 168558",
"eredeti": "Pickles, cucumber, dill or kosher dill"
},
{
"id": "eper",
"nev": "Eper",
"kereso": "eper",
"per100": {
"zsir": 0.3,
"rost": 2.0,
"feh": 0.67,
"ch": 7.68,
"kcal": 32.0
},
"adag": 100,
"adagNev": "1 marék",
"forras": "USDA FoodData Central, SR Legacy, FDC 167762",
"eredeti": "Strawberries, raw"
},
{
"id": "korte",
"nev": "Körte",
"kereso": "körte",
"per100": {
"zsir": 0.14,
"ch": 15.23,
"kcal": 57.0,
"feh": 0.36,
"rost": 3.1
},
"adag": 170,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 169118",
"eredeti": "Pears, raw"
},
{
"id": "oszibarack",
"nev": "Őszibarack",
"kereso": "barack,őszibarack",
"per100": {
"ch": 9.54,
"kcal": 39.0,
"rost": 1.5,
"feh": 0.91,
"zsir": 0.25
},
"adag": 150,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 169928",
"eredeti": "Peaches, yellow, raw"
},
{
"id": "szilva",
"nev": "Szilva",
"kereso": "szilva",
"per100": {
"ch": 11.42,
"kcal": 46.0,
"feh": 0.7,
"rost": 1.4,
"zsir": 0.28
},
"adag": 30,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 169949",
"eredeti": "Plums, raw"
},
{
"id": "cseresznye",
"nev": "Cseresznye",
"kereso": "cseresznye",
"per100": {
"ch": 16.01,
"kcal": 63.0,
"zsir": 0.2,
"feh": 1.06,
"rost": 2.1
},
"adag": 100,
"adagNev": "1 marék",
"forras": "USDA FoodData Central, SR Legacy, FDC 171719",
"eredeti": "Cherries, sweet, raw"
},
{
"id": "gorogdinnye",
"nev": "Görögdinnye",
"kereso": "dinnye,görögdinnye",
"per100": {
"feh": 0.61,
"rost": 0.4,
"zsir": 0.15,
"ch": 7.55,
"kcal": 30.0
},
"adag": 250,
"adagNev": "1 szelet",
"forras": "USDA FoodData Central, SR Legacy, FDC 167765",
"eredeti": "Watermelon, raw"
},
{
"id": "kivi",
"nev": "Kivi",
"kereso": "kivi",
"per100": {
"feh": 1.14,
"rost": 3.0,
"zsir": 0.52,
"ch": 14.66,
"kcal": 61.0
},
"adag": 70,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 168153",
"eredeti": "Kiwifruit, green, raw"
},
{
"id": "mandarin",
"nev": "Mandarin",
"kereso": "mandarin",
"per100": {
"zsir": 0.31,
"ch": 13.34,
"kcal": 53.0,
"feh": 0.81,
"rost": 1.8
},
"adag": 80,
"adagNev": "1 db",
"forras": "USDA FoodData Central, SR Legacy, FDC 169105",
"eredeti": "Tangerines, (mandarin oranges), raw"
},
{
"id": "narancsle",
"nev": "Narancslé",
"kereso": "narancslé,gyümölcslé",
"per100": {
"feh": 0.7,
"rost": 0.2,
"zsir": 0.2,
"ch": 10.4,
"kcal": 45.0
},
"adag": 200,
"adagNev": "1 pohár",
"forras": "USDA FoodData Central, SR Legacy, FDC 169098",
"eredeti": "Orange juice, raw (Includes foods for USDA's Food Distribution Program)"
},
{
"id": "kola",
"nev": "Kóla (cukros)",
"kereso": "kóla,üdítő",
"per100": {
"zsir": 0.25,
"ch": 10.36,
"kcal": 42.0,
"rost": 0.0,
"feh": 0.0
},
"adag": 330,
"adagNev": "1 doboz",
"forras": "USDA FoodData Central, SR Legacy, FDC 174852",
"eredeti": "Beverages, carbonated, cola, regular"
}
];
globalThis.BELEFER_RECIPES = [
{
"id": "rantott_hus",
"nev": "Rántott hús (sertés)",
"kereso": "rántott hús,bécsi szelet",
"osszetevok": [
{
"id": "karaj_nyers",
"g": 120
},
{
"id": "liszt",
"g": 8
},
{
"id": "tojas",
"g": 12
},
{
"id": "morzsa",
"g": 15
},
{
"id": "olaj",
"g": 12
}
],
"adag": 160,
"adagNev": "1 szelet",
"forras": "Tipikus házi recept (Belefér-becslés), USDA-összetevőkből"
},
{
"id": "rakott_krumpli",
"nev": "Rakott krumpli",
"kereso": "rakott krumpli",
"osszetevok": [
{
"id": "krumpli_fott",
"g": 600
},
{
"id": "tojas_fott",
"g": 200
},
{
"id": "kolbasz",
"g": 100
},
{
"id": "tejfol",
"g": 200
},
{
"id": "vaj",
"g": 20
}
],
"adag": 350,
"adagNev": "1 adag",
"forras": "Tipikus házi recept (Belefér-becslés), USDA-összetevőkből"
},
{
"id": "tokfozelek",
"nev": "Tökfőzelék",
"kereso": "tökfőzelék,főzelék",
"osszetevok": [
{
"id": "tok",
"g": 800
},
{
"id": "tejfol",
"g": 100
},
{
"id": "liszt",
"g": 30
},
{
"id": "olaj",
"g": 20
},
{
"id": "hagyma",
"g": 30
},
{
"id": "cukor",
"g": 5
}
],
"adag": 300,
"adagNev": "1 tányér",
"forras": "Tipikus házi recept (Belefér-becslés), USDA-összetevőkből"
},
{
"id": "borsofozelek",
"nev": "Borsófőzelék",
"kereso": "borsófőzelék,főzelék",
"osszetevok": [
{
"id": "borso",
"g": 700
},
{
"id": "tej",
"g": 200
},
{
"id": "liszt",
"g": 30
},
{
"id": "vaj",
"g": 20
},
{
"id": "cukor",
"g": 10
}
],
"adag": 300,
"adagNev": "1 tányér",
"forras": "Tipikus házi recept (Belefér-becslés), USDA-összetevőkből"
},
{
"id": "spenotfozelek",
"nev": "Spenótfőzelék",
"kereso": "spenótfőzelék,főzelék",
"osszetevok": [
{
"id": "spenot",
"g": 700
},
{
"id": "tej",
"g": 200
},
{
"id": "liszt",
"g": 30
},
{
"id": "vaj",
"g": 20
}
],
"adag": 300,
"adagNev": "1 tányér",
"forras": "Tipikus házi recept (Belefér-becslés), USDA-összetevőkből"
},
{
"id": "lencsefozelek",
"nev": "Lencsefőzelék",
"kereso": "lencsefőzelék,főzelék",
"osszetevok": [
{
"id": "lencse",
"g": 700
},
{
"id": "hagyma",
"g": 50
},
{
"id": "liszt",
"g": 30
},
{
"id": "olaj",
"g": 25
},
{
"id": "tejfol",
"g": 50
}
],
"adag": 300,
"adagNev": "1 tányér",
"forras": "Tipikus házi recept (Belefér-becslés), USDA-összetevőkből"
}
];
