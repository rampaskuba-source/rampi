# PROGRESS

## 2026-11-30 – /novy-produkt (1. kolo)
- Kandidáti: sprchová hlavice s filtrem (28/35), ruční napařovač (27), spin scrubber, auto vysavač, vakuovačka (vyřazeny – Action/Lidl levněji).
- Kalkulace (nákupy jen odhad): hlavice 28,5 % čistý zisk, napařovač 28,9 % → pod 45 %.
- Kritik: ZAMÍTNUTO. Napařovač má Lidl za 479 Kč, hlavici Kaufland od 289 Kč.
- Zjištění: pravidlo „prodej 3–4× nákup“ při 30 % reklamě dává jen ~37 %; pro 45 % je potřeba ~6×.
- Blokováno: napojse.cz, dropshipping.cz, alza.cz, heureka.cz nejsou v síti povolené → nákupní ceny neověřeny.
- Další krok: povolit weby dodavatelů / Rampi dodá nákupní ceny; hledat dražší segment (prodej 900–1500 Kč).

## 2026-11-30 – rozhodnutí o zisku
- Cena 3–4× nákup (a ne dráž než Alza/Kaufland). Organicky ≥ 45 % čistého zisku, s placenou reklamou ≥ 25 %.
- Síť: nové prostředí „rampi“ – napojse.cz funguje; heureka/alza vrací 403 (ochrana proti robotům), dropshipping.cz zatím neodpovídá.

## 2026-11-30 – tým v4 + /instalace
- Agenti a příkazy přepsány na v4 (tester: Playwright MCP + emil break-ui; web-designer: taste-skill + emil). CLAUDE.md beze změny (v4 = stejné, zůstalo nové pravidlo zisku).
- Playwright MCP přidán do eshop/.mcp.json (Node 22 OK). Pluginy emil + taste-skill čekají na vložení příkazů Rampim.

## 2026-11-30 – dodavatelé
- Rampi: dodavatel může být odkudkoli, hlavně rychlé dodání. Pravidlo: sklad v EU, doručení ideálně ≤5, max 7 prac. dnů.

## 2026-11-30 – kolo 2 produktů
- Vyřazeno: jump starter (Lidl 999 Kč, Action), autokamera (nákup ~1 520 Kč u Lemona → nesplní zisk), fontána a masážní pistole (Action PL), robot na okna (mimo cenový segment).
- Značkové zboží z EU velkoobchodu (Baseus, Azdome) má nákup ~60 EUR → marže nevychází. Hledat neznačkové zboží z CJ/Syncee EU skladů.
- Nákupní ceny u Syncee/Spocket/Napojse/CJ jsou po přihlášení → potřeba účet (rozhodne Rampi).
- Do prostředí přidány hosty CJ, Syncee, Lemona, Spocket.

## 2026-11-30 – kolo 3 (TikTok winning produkty)
- Rampi: hledat winning produkty z TikToku, reklama na TT s odkazem na e-shop.
- Výsledek: nic ověřeného, blokovala síť. Hypotézy k ověření: chytré krmítko pro zvířata, bezdrátový obědový box (zatím jen US).
- EU TikTok Shop žebříčky vede kosmetika a značkové spotřebiče (Ninja, Shark) – to prodávat nemůžeme.
- Prostředí „rampi“ přepnuto na neomezenou síť.

## 2026-11-30 – kolo 4 + web
- Kandidát: Wi-Fi krmítko 4 L (1 299 Kč, 2 ks 2 399 Kč); záloha teploměr na maso 2 sondy (899 Kč).
- Kritik: OPRAVIT – nákup krmítka neověřen, odhad 900–1 300 Kč z EU skladu → marže nevychází. Podmínka: nákup vč. dopravy ≤ 616 Kč, jinak teploměr.
- Hotovo: právní texty (pravni/), web náhled „Domovík“ (web/index.html, texty.md). Nic nepublikováno.
- Shopify obchod nezaložen – čeká na Rampiho „ano“.

## 2026-11-30 – návrat k Rampiho plánu (tabule „Plán e-shopu“)
- Hlavní produkt: aku rotační čistič s teleskopickou tyčí, prodej 990 Kč, nákup max 545 Kč, Napojse (sklad ČR, 2–5 dní). Záloha: aku vysavač do auta, ohřívač rukou.
- Sezónní kalendář: zima ohřívač rukou, jaro vychytávky, léto ventilátor na krk, podzim LED lampy; celý rok čistič + vysavač do auta.
- Krmítko zrušeno (nebylo v plánu). Web v2 se přestavuje na čistič.
- Pozor: Action má základní 3v1 čistič za 189,90 Kč → web musí ukázat jasně lepší variantu (aku, teleskop, víc hlavic).
- Shopify náhledový obchod Domovík založen; krmítko v něm zatím je – vyměnit za čistič.

## 2026-11-30 – web v3 + kritik
- Web v3 (3D čistič, animace, přechody barev) hotový. Kritik: OPRAVIT → opraveno: žádné „skladem v ČR“ (do ověření „do 7 dnů“), bez vodotěsnosti, bez dobírky, balíček 2 ks 1 799 Kč bez přeškrtnuté ceny.
- Zbývá: skutečné fotky/video produktu od dodavatele, parametry z datasheetu, údaje provozovatele.
- Připravena Shopify sekce web/shopify/domovik-landing.liquid (košík přes /cart/add.js). Nahrání čeká na znovupřihlášení Shopify konektoru.

## 2026-11-30 – tým v5 (Mark Builds Brands)
- Agenti a příkazy přepsány na v5 (nový agent vyzkumnik-trhu, příkaz /spusteni-3-dny). Do CLAUDE.md přidána pravidla MBB; dosavadní pravidla zůstala.
- KONFLIKT: nové pravidlo „hrubá marže ≥ 700 Kč a prodej ≥ 3× nákup“ – rotační čistič (prodej 990, nákup ≤ 545) má max ~445 Kč → podle v5 neprojde. Rozhodne Rampi.
- Rampi: NOVÝ produkt, platí pravidla v5. Cenové pravidlo sjednoceno: hrubá marže ≥ 700 Kč a prodej ≥ 3× nákup (staré 45 % zrušeno ve všech agentech). Rotační čistič odložen.

- 2026-11-30: Den 1 hotov (produkt/den1-kandidati.md). Vítěz IPL epilátor 2 290 Kč, záloha Shiatsu masážer 1 490 Kč. Poptávka (100+ reklam) a nákupní cena NEOVĚŘENY – blokované weby. Čeká na Rampiho.
- 2026-11-30: Rampi: e-shop pro celou EU, vše anglicky, ceny v EUR. Právní texty a texty webu budou EN. Pozor: DPH přes OSS při prodeji do EU.
- 2026-11-30: Rampi schválil IPL epilátor (EU, EN, EUR). Spuštěn vyzkumnik-trhu (research/).
- 2026-11-30: Research IPL hotov (research/ipl-epilator/, 4 docs). Web unisex, test 2 sady ženy + 1 muži. Zákaz slov permanent/painless. Citace z výtahů vyhledávače – ověřit. Den 1 hotov.
- 2026-11-30: Dodavatel IPL (produkt/ipl-dodavatel.md): nic neověřeno. Doporučen CJdropshipping sklad DE/PL (cena za loginem). Cena 99 €, 2 ks 179 €, strop nákupu 33 €. Syncee/InnovaGoods neprojde (63 €, BigBuy). Připojený Shopify obchod má jiné projekty – čeká se, zda nový obchod Lumora.
- 2026-12-01: Plán reklam Lumora (reklamy/lumora-plan.md): 3 sady (ženy×2, muži), BE CPA 61,81 € (s DPH ~44,6 €), 12 obrázkových konceptů, 9 TT hooků. Čeká na kritika a dodavatele.
- 2026-12-01: Právní texty EN hotové (pravni/en/). RIZIKO: IPL spadá pod MDR příloha XVI – nutné prohlášení o shodě + certifikát notifikované osoby od dodavatele, jinak neprodávat. GPSR: odpovědná osoba v EU, varování v místních jazycích. OSS DPH nejspíš od 1. prodeje.
- 2026-12-01: Web Lumora hotový jako návrh (web/lumora/index.html + shopify/lumora-product.liquid), fotky produktu zatím prázdná místa. Gate taste-skill FAIL 32 (hlavně placeholdery).
