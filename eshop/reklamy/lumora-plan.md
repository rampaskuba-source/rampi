# Lumora IPL – plán testu reklam (Meta image ads first → TikTok video) – 2026-12-01

> **CZ shrnutí:** 1 kampaň, 3 sady = 3 zprávy (2× ženy, 1× muži), 4 obrázkové kreativy na sadu, ~50 $/den (≈ 43 € ODHAD kurzu). Break-even CPA **61,81 €** (nákup 30 €, bez DPH v kalkulaci) → s DPH CZ jen ~44,6 €. Rozhoduje útrata, ne dny. Žádná čísla výkonu tu nejsou vymyšlená – vše níže jsou pravidla a prahy odvozené z ceny.
> Zdroje: `research/ipl-epilator/1–4`, `produkt/ipl-dodavatel.md`, `CLAUDE.md`.

## 0. Blokery před spuštěním (bez nich reklamu nepouštět)
1. **Dodavatel není potvrzený** (CJ DE/PL čeká na ověření). Nákup + doprava ≤ 33 € a doručení ≤ 7 prac. dnů → jinak celý výpočet níže neplatí.
2. **Fotky:** používat jen fotky konkrétního SKU od dodavatele (s ověřeným právem užití) nebo vlastní fotky vzorku. Žádné AI „před/po“, žádné cizí fotky značek (Ulike, Braun, Philips).
3. **Specifikace v kreativách** (počet záblesků, úrovně, chlazení, senzor pleti, CE) = `[SPEC]` – doplnit až z listingu/manuálu zvoleného kusu. Syncee kus má 999 999 záblesků a 5 úrovní – u CJ kusu **neověřeno**.
4. **Záruka:** v kreativách je `[GUARANTEE]`. Zákonné minimum v EU = 14 dní na odstoupení. „30-day money-back“ použít jen pokud to Rampi schválí a bude v obchodních podmínkách (`pravni-kontrola`).
5. **Cena salonu:** zpráva 2 („less than one salon session“) jen po ověření cen laserového ošetření v cílových zemích (zdroj + datum do `DENIK.md`). Do té doby používat verzi bez čísla.
6. **Meta Ad Library:** před výrobou projít „IPL hair removal“ (ženy vs muži) a u každého konceptu níže doplnit 1 odkaz na ověřený vzor (pravidlo 80/20). V tomto plánu jsou koncepty postavené na běžných ověřených formátech (us-vs-them, notes app, srovnávací tabulka, checklist), **ale konkrétní reklamy v knihovně jsem neviděl** (přístup blokován v předchozím výzkumu).
7. Pokladna prošlá testovací platbou, Meta Pixel + Conversions API (Shopify app) měří Purchase.

## 1. Break-even CPA (€)
Vzorec z `produkt/ipl-dodavatel.md`: příspěvek před reklamou = prodej − nákup vč. dopravy − platby (2 % + 0,26 €) − vratky 5 % (rezerva).

| Nákup + doprava | Příspěvek = **break-even CPA** (1 ks, 99 €) | Break-even ROAS |
|---|---|---|
| 25 € (ODHAD) | 66,81 € | 1,48 |
| **30 € (pracovní předpoklad)** | **61,81 €** | **1,60** |
| 33 € (hranice 3×) | 58,81 € | 1,68 |

- **Balíček 2 ks / 179 €** (při 2× 30 € nákupu): 179 − 60 − 3,84 − 8,95 = **106,21 €** na objednávku. Proto rozhoduje **ROAS ≥ 1,60**, ne jen CPA, jakmile se prodávají balíčky.
- **DPH:** pokud je Rampi plátce (OSS), z 99 € odejde DPH (CZ 21 % = 17,18 €) → break-even CPA klesne na **~44,6 €** (ROAS ~2,2). Ověřit s účetní – **dokud není jasno, rozhodovat podle přísnějšího čísla 44,6 €.**
- Pracovní hodnoty v pravidlech níže: **BE = 61,81 € (bez DPH) / 44,6 € (s DPH CZ)**. Vzorec pro přepočet po potvrzení nákupu: BE = 99 − nákup − 2,24 − 4,95.

## 2. Struktura testu (Meta, 1 kampaň)
- **Kampaň:** Sales, cíl Purchase, 1 kampaň. Rozpočet na úrovni sad (ABO), aby každá zpráva dostala stejnou útratu: **3 × ~14 €/den ≈ 43 €/den** (≈ 50 $, ODHAD kurzu 0,86).
- **Cílení:** široké (broad), věk **18+ povinně** (Meta: kosmetické/light treatments), Advantage+ audience vypnout jen pro pohlaví v sadách 1–2 (ženy) a 3 (muži). Země: začít 1–3 trhy s nejrychlejším doručením ze skladu dodavatele (např. DE + CZ/PL) – rozhodnout podle potvrzeného skladu. Jazyk reklam EN.
- **Umístění:** Advantage+ placements; formáty 1:1 (1080×1080) + 4:5 (1080×1350) + 9:16 (1080×1920) ke každé kreativě.

| Sada | Zpráva (úhel) | Pohlaví | Kreativy |
|---|---|---|---|
| A | **Stop the daily shave** – frustrace + čas | ženy | A1–A4 |
| B | **Skip the salon bill** – peníze + soukromí | ženy | B1–B4 |
| C | **Chest & shoulders, sorted at home** – sebevědomí bez studu (purple ocean) | muži | C1–C4 |

Záložní zpráva (sada D, nahradí poraženou sadu): **Honest fit** – „Made for dark hair on light-to-medium skin. Not for blonde, red or grey hair.“

## 3. Pravidla pro všechny texty a vizuály (compliance)
- **Nikdy:** „permanent“, „painless/pain-free“, „laser“ (je to IPL), „medical-grade“, „clinically proven“, „dermatologist approved“, čísla % úbytku chlupů bez vlastního důkazu. Nekopírovat názvy z listingu dodavatele („Permanent Painless…“).
- **Žádné before/after** (ani split-screen „hairy vs smooth“ na stejné kůži), žádné zoom-in na chlupy jako „problém“, žádný ideál těla.
- **Meta personal attributes:** neoslovovat čtenáře tak, že tvrdíme jeho vlastnost/tělo: ❌ „Your hairy back…“, „Ashamed of your chest?“, „Tired of your razor bumps?“ → ✅ „Razor bumps after every shave? There's another routine.“ je hraniční – bezpečnější formulace ve 3. osobě nebo o produktu: „For anyone done with daily shaving.“ Všechny texty níže jsou psané takto.
- **Vždy:** „hair reduction“, realistický čas („many people notice a difference after ~3 sessions“ – Mamamia/Global News, single reviewers), vhodnost („works on dark hair, light-to-medium skin“), věk 18+.
- **Vizuály ze skutečných fotek dodavatele:** produkt na pozadí, produkt v ruce, detail displeje/úrovní, obsah balení (brýle, strojek – podle balení), lifestyle fotky z listingu jen pokud nepůsobí jako před/po. Text na obrázku max ~20 % plochy, velké písmo, čitelné na mobilu.

## 4. Obrázkové koncepty (12)
Formát popisu: **Headline na obrázku** · Primary text (EN) · CTA · Vizuální brief.
CTA = Meta tlačítko. Odkaz vždy na produktovou stránku (ne homepage).

### Sada A – ženy – „Stop the daily shave“
**A1 – Notes-app / to-do list (převzatý formát)**
- **Headline:** „Things I stopped doing this year: ☐ shaving every morning“
- **Primary:** „Stubble back by morning, razor in the shower every day – that was the routine. Lumora is an at-home IPL device: about 10–20 minutes a session, once a week to start, then occasional top-ups. It's hair *reduction*, not magic – many people notice a difference after around 3 sessions. Works on dark hair and light-to-medium skin. 18+. [GUARANTEE]“
- **CTA:** Shop Now
- **Visual:** Screenshot styl iOS Notes (vlastní grafika, ne skutečný screenshot cizí osoby): seznam 3–4 položek s odškrtnutými boxy („buying razor refills ✓“, „5-minute shave before leaving ✓“). Vpravo dole výřez supplier packshotu Lumora.

**A2 – Time math (kalkulace)**
- **Headline:** „Daily shave vs. one session a week“
- **Primary:** „A daily shave adds up fast. Lumora swaps it for a weekly at-home routine – roughly 10–20 minutes per session, fewer sessions once you're into maintenance. Results build gradually; consistency matters. Made for dark hair on light-to-medium skin.“
- **CTA:** Learn More
- **Visual:** Čistý dvousloupcový graf/tabulka (ne foto kůže): vlevo ikona břitvy + „7× a week“, vpravo supplier packshot + „1× a week to start“. Čísla minut nepočítat za zákazníka – jen frekvence (pravdivá dle návodu `[SPEC]`).

**A3 – Product hero + 3 benefits (callout)**
- **Headline:** „Smooth-skin routine. At home. On your schedule.“
- **Primary:** „No appointments, no wax strips. Lumora uses intense pulsed light to reduce regrowth over time. [SPEC: 5 levels] so you can start low and go up when you're ready. Comes with protective goggles [SPEC]. Read the suitability chart before you buy.“
- **CTA:** Shop Now
- **Visual:** Supplier packshot na teplém neutrálním pozadí (béžová/pískovaná), 3 šipky na produkt: „[SPEC] intensity levels“, „Skin-contact safety flash [SPEC]“, „Goggles included [SPEC]“. Žádná kůže v detailu.

**A4 – Black Friday/Christmas gift úhel (sezónní, 1. – 24. 12.)**
- **Headline:** „The gift that ends the daily razor routine“
- **Primary:** „For the person who's always running late because of a shave. Lumora at-home IPL – [bundle: 2 for 179 €, one to gift, one to keep]. Ships from EU warehouse in [X] working days. 18+. Not for blonde, red or grey hair.“
- **CTA:** Shop Now
- **Visual:** Supplier packshot krabice + produkt na stole s jednoduchou mašlí/papírem (vlastní foto vzorku nebo jednoduchá kompozice v Canvě nad packshotem). Badge „2 for 179 €“.

### Sada B – ženy – „Skip the salon bill“
**B1 – Us vs. them tabulka (převzatý formát)**
- **Headline:** „Salon light treatment vs. Lumora at home“
- **Primary:** „Salon sessions mean bookings, travel and a bill every time. Lumora brings intense pulsed light home for a one-off 99 €. Same idea – light-based hair reduction – on your own schedule. Results are gradual and need regular sessions. Works on dark hair, light-to-medium skin.“
- **CTA:** Shop Now
- **Visual:** Tabulka 2 sloupce: řádky „Appointments“, „Price“, „Privacy“, „Schedule“. Salon = ikony (kalendář, „€€€ per session“ – **bez čísla, dokud není ověřeno**), Lumora = packshot + „99 € one-off“. Žádné logo konkrétního salonu/značky.

**B2 – Price-anchor („less than one session“) – POUZE po ověření cen**
- **Headline:** „Less than the price of one salon session“ `[VERIFY salon prices per market]`
- **Primary:** „We checked [source, date]: one salon laser/IPL session in [country] costs from [X €]. Lumora is 99 € once, and you use it at home. It's hair reduction with regular use – not an overnight fix.“
- **CTA:** Shop Now
- **Visual:** Velké číslo „99 €“ vedle supplier packshotu, pod tím malým písmem zdroj ceny salonu.

**B3 – Privacy / no audience**
- **Headline:** „No appointments. No one watching. Just you and 15 minutes.“
- **Primary:** „Bikini line, underarms, legs – done at home, whenever suits you. Lumora's flashes feel like a warm snap for most people; start on the lowest level and do a patch test first. Not suitable for very dark skin or light hair – see the chart on our page.“
- **CTA:** Shop Now
- **Visual:** Supplier lifestyle foto koupelny/ložnice s produktem (bez detailu ošetřované kůže), nebo packshot na ručníku. Teplé světlo, klid.

**B4 – FAQ karta (námitky)**
- **Headline:** „4 questions before you buy an at-home IPL“
- **Primary:** „1) Does it hurt? Most describe a warm snap; you control the level. 2) Is it permanent? No – it's long-lasting reduction with maintenance. 3) Will it work on me? Dark hair + light-to-medium skin, yes. Blonde/red/grey hair, no. 4) How soon? Many notice a change after ~3 sessions. Full answers on our page.“
- **CTA:** Learn More
- **Visual:** Karta ve stylu carousel/čistá typografie, 4 otázky s ✓, malý packshot v rohu. Možno i jako carousel 4 slidy + packshot.

### Sada C – muži – „Chest & shoulders, sorted at home“
(Tón: pozitivní, „your grooming, your call“. Žádné zesměšňování chlupů, žádné „gross/nobody wants“, žádné fotky chlupatých zad.)

**C1 – Grooming kit layout**
- **Headline:** „The grooming upgrade for chest & shoulders“
- **Primary:** „No wax strips, no razor itch on the chest, no appointments. Lumora at-home IPL reduces regrowth with regular sessions. Works best on dark hair and light-to-medium skin. Back? Easier with a partner – we'll be straight with you. 18+.“
- **CTA:** Shop Now
- **Visual:** Flat-lay na tmavém pozadí (břidlice/černá): supplier packshot + brýle + ručník + běžná pánská kosmetika. Maskulinní paleta (antracit, tmavě zelená). Žádné tělo.

**C2 – „Your call“ minimal type**
- **Headline:** „Your body hair. Your call.“
- **Primary:** „Keep it, trim it, or reduce it at home. If you choose the last one, Lumora is a 99 € at-home IPL device for chest, shoulders and arms. Sessions of about 10–20 minutes; results build over several weeks.“
- **CTA:** Learn More
- **Visual:** Velká typografie na tmavém pozadí, dole packshot. Jednoduché, sebevědomé.

**C3 – Razor vs wax vs IPL srovnání**
- **Headline:** „Razor, wax or IPL? Quick comparison for chest hair“
- **Primary:** „Razor: quick, but daily and itchy as it grows back. Wax: lasts longer, but salon visits. IPL at home: slower start, gradual long-term reduction with regular use. Lumora = option 3, for dark hair on light-to-medium skin.“
- **CTA:** Learn More
- **Visual:** 3sloupcová tabulka s ikonami (břitva / vosk / packshot Lumora), hodnocení „frequency / hassle / privacy“ ikonami, ne čísly.

**C4 – Summer prep (běží i v zimě – posilovna/dovolená)**
- **Headline:** „Start in winter. Ready by summer.“
- **Primary:** „IPL works gradually – that's why the best time to start is months before the beach or a holiday. Weekly sessions at home, then occasional top-ups. Lumora, 99 €, ships from an EU warehouse.“
- **CTA:** Shop Now
- **Visual:** Supplier packshot + jednoduchý kalendář/timeline „Dec → Jun“. Případně obrázek gym tašky s produktem. Bez nahého torza.

### Záložní sada D (honest fit) – 2 koncepty k přípravě
- **D1 Headline:** „Not for everyone. Here's who it works for.“ – tabulka barev chlupů × tónů pleti (ilustrace, ne fotky lidí).
- **D2 Headline:** „Why cheap IPLs ‘don’t work’ for some people“ – vysvětlení: světlé chlupy, nepravidelné používání, příliš nízká úroveň; packshot.

## 5. TikTok – 3 video hooky na zprávu (až po vítězné zprávě; organicky hned)
Video 15–30 s: 3 s hook → problém → produkt → důkaz (demo, **ne before/after**) → „link in bio“. Prompty dělá `video-produkce`.

| # | Zpráva | Hook (první 2 s, EN) | Formát | Text na obrazovce |
|---|---|---|---|---|
| 1 | A | „POV: you stopped packing a razor for every trip“ | POV, kufr se balí | „1 device. Weekly routine.“ |
| 2 | A | „Things I wish I'd started before summer, part 1“ | „wish I had it sooner“ list | „Starts working gradually – start early“ |
| 3 | A | „Unboxing the thing that replaced my morning shave“ | unboxing (skutečný vzorek) | „Hair reduction, not magic – ~3 sessions“ |
| 4 | B | „I did the math on salon sessions vs this“ | srovnání / kalkulačka na obrazovce | „99 € once“ (ceny salonu jen ověřené) |
| 5 | B | „Things you can do at home now instead of booking an appointment“ | list / den v životě | „No bookings. Your schedule.“ |
| 6 | B | „Skeptic tries an at-home IPL – honest first session“ | skeptik → přesvědčený (bez výsledku „po“) | „Feels like a warm snap – starting on level 1“ |
| 7 | C | „Guys, nobody tells you this about chest hair grooming“ | talking head / text | „Razor itch? There's another option.“ |
| 8 | C | „Gym bag essentials I didn't expect to buy“ | gym bag reveal | „At-home IPL for chest & shoulders“ |
| 9 | C | „Honest answer: can you do your own back? No. Here's what we do.“ | upřímnost / partner demo (oblečeno, jen ukázka přístroje) | „Back = partner job. Chest = solo.“ |

TikTok: 18+ cílení, stejné zákazy (permanent/painless/before-after). Placené Spark Ads až na organické video s nejlepšími čísly a jen se souhlasem Rampiho.

## 6. Denní rutina čtení dat (1× ráno, ~15 min, bez emocí)
1. Ads Manager → kampaň → sloupce: **Amount spent, Purchases, Cost per purchase, Purchase ROAS, Add to cart, Initiate checkout, CTR (link), CPC (link), CPM, Frequency** – úroveň sady i reklamy, rozsah „od spuštění“ + „včera“.
2. Shopify → Orders: spárovat počet objednávek se zdrojem (Meta vs ostatní), zkontrolovat balíčky (AOV).
3. Projít pravidla v bodě 7 **jen podle útraty**, ne podle počtu dní.
4. Zapsat do `DENIK.md`: datum, útrata na sadu, nákupy, CPA, ROAS, co se vypnulo/zapnulo a proč (1 řádek na rozhodnutí).
5. Přidat **min. 2 nové kreativy denně** do sady, která vede (varianty vítězného headline/vizuálu), nebo do sady, kde se něco vypnulo.
6. Měnit rozpočet max. 1× denně a max. o ~20–30 % (ODHAD běžné praxe – Meta jinak resetuje učení).

## 7. Kill / scale pravidla (BE = break-even CPA; použít 44,6 € dokud není potvrzeno DPH/nákup)
**Reklama (kreativa):**
- Útrata **1× BE** a **0 přidání do košíku** → vypnout.
- Útrata **2× BE** a **0 nákupů** → vypnout.
- CPA > **1,5× BE** po 2+ nákupech → vypnout.
- Kreativa s nákupem pod BE → nechat, udělat 2–3 varianty (jiný headline / jiný vizuál, stejná zpráva).

**Sada (zpráva):**
- Útrata **~3× BE** (≈ 135–185 €) a žádný nákup → zpráva prohrála, sadu vypnout, spustit záložní sadu D.
- Celkové rozhodnutí o testu při útratě kampaně **~5–7 tis. Kč (≈ 200–280 € ODHAD kurzu)**: vítěz = sada s nejnižším CPA **pod BE** (nebo ROAS ≥ 1,60 bez DPH / ~2,2 s DPH).
- Žádná sada pod BE po ~3× cílové CPA na sadu → nový hook/zpráva, případně signál `produkt-hledac` (dle pravidel agenta).

**Scale vítěze:**
- Sada pod BE 3+ dny po sobě (dle útraty, min. ~3 nákupy): rozpočet +20–30 % denně.
- Vítěznou zprávu dát do **nadpisu produktové stránky** (`web-designer`) a převést do videa (TikTok hooky výše + Meta Reels).
- Vítězná kreativa → nová sada s 3–6 variantami (jiný formát: carousel, 9:16 video, UGC).
- 50–70 % kreativ selže – normální, nereagovat emocionálně.

## 8. Co plán NEobsahuje (záměrně)
- Žádné odhady CTR, CPM, konverzního poměru ani očekávaného CPA – data zatím neexistují.
- Žádné recenze/testimonialy – jen od skutečných zákazníků po prvních objednávkách.
