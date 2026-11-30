# Návod na spuštění e-shopu (krok za krokem)

Stav ke dni **2026-11-30**. Plán: aku rotační čistič, prodej 990 Kč, nákup max 545 Kč, dodavatel přes Napojse (sklad ČR), Shopify, trh CZ + SK.

Legenda: **[OVĚŘENO]** = zjištěno na uvedeném webu dnes. **[ODHAD]** = můj odhad nebo nepotvrzeno. **[RAMPI]** = krok, který musí udělat Rampi sám (účty, platby, doklady).

> Právní a daňové části jsou návrh od AI, ne poradenství. Před spuštěním je zkontroluje účetní a právník (viz `pravni/kontrolni-seznam.md`).

---

## 0. Co je jinak, než plán předpokládal

1. **Napojse není dodavatel ani dropshipping služba.** Je to nástroj na práci s feedy (ceny, sklad, marže) plus katalog „Business Point" s 300+ dodavateli. Zboží, balení, dopravu i vratky řeší **dodavatel**, podmínky si s ním domlouváš zvlášť. [OVĚŘENO: https://napojse.cz/dropshipping, https://napojse.cz/napojse-business-point]
2. **Shopify není mezi integracemi Napojse.** Seznam obsahuje Shoptet, Upgates, FastCentrik, Webareal, Eshop-rychle, Exitshop a srovnávače. Pro ostatní platformy je „XML feed". Do Shopify půjde feed jen přes import aplikaci (FeedFix apod.). [OVĚŘENO: https://napojse.cz/llms.txt, https://napoveda.napojse.cz/cs/articles/17429295-propojeni-jake-jsou-typy-propojeni-a-exportu]
3. **Napojse stojí od 490 Kč/měs. bez DPH**, 30 dní zdarma bez karty. Cena se odvíjí od počtu produktů, dodavatelů a denních aktualizací. [OVĚŘENO: https://napojse.cz/cenik]
4. **Shopify Payments v ČR funguje**, ale nutné je **IČO** (potřebuješ živnost dřív než platby). [OVĚŘENO: https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/czechia, podmínky https://www.shopify.com/cz/legal/terms-payments/cz]
5. **Shopify ceník v CZK:** Basic 499 Kč/měs. při ročním placení, 670 Kč/měs. při měsíčním. První 3 měsíce 25 Kč/měs. [OVĚŘENO: https://www.shopify.com/cz/pricing]
6. **Doprava zdarma při ceně 990 Kč zlikviduje marži** (viz kap. 3). Cíl 45 % zisku bez reklamy vychází jen když dopravu platí zákazník.
7. **DPH past:** platby za Shopify a TikTok reklamy jdou ze zahraničí (Irsko). Neplátce se tím může stát **identifikovanou osobou** a má 15 dní na registraci (viz kap. 5). **Musí rozhodnout účetní.**
8. **Nákupní cenu a sklad nevidíš na webu.** Jsou v účtu Napojse po přihlášení, ověření proběhne až po registraci. [ODHAD: ceny dodavatelů nejsou veřejně na napojse.cz]

---

## 1. Napojse a dodavatel

### 1.1 Registrace v Napojse (zdarma, 30 dní)
- Kde: https://app.napojse.cz/sign/up, tlačítko „Vyzkoušet zdarma".
- Cena: 0 Kč prvních 30 dní, bez zadání karty. [OVĚŘENO: https://napojse.cz/]
- Čas: 5 minut. **[RAMPI]** (zakládání účtu = jen s Rampiho „ano").
- Poté: tarif 490 Kč/měs. bez DPH (≈ 593 Kč s DPH 21 %), platíš kreditem, bez závazku, smlouva se nepodepisuje (souhlas s obchodními podmínkami). [OVĚŘENO: https://napojse.cz/cenik, https://napojse.cz/faq]
- Sleva při platbě předem: 12 měsíců +1 měsíc zdarma, 24 měsíců +3 měsíce zdarma. [OVĚŘENO]
- Podpora česky: reakce do 48 h (základní). [OVĚŘENO: https://napojse.cz/]

### 1.2 Najít dodavatele s čističem a skladem v ČR
- Kde: v Napojse levé menu → **Business Point**.
- Filtry: kategorie, minimální marže, **země dodavatele**, typ spolupráce (**dropshipping** / velkoobchod). Hledat lze i podle produktu (napiš „rotační čistič"). [OVĚŘENO: https://napoveda.napojse.cz/cs/articles/15128987-jak-najit-dodavatele-na-business-pointu]
- Klikni na dodavatele → **medailonek**: podmínky spolupráce, katalogy, kontaktní osoba. [OVĚŘENO]
- Tlačítko „Napojit katalog" (hned) nebo „Požádat o napojení" (dodavatel musí schválit, napíšeš mu vzkaz, sledování v Business Point → Moje žádosti). [OVĚŘENO: https://napoveda.napojse.cz/cs/articles/15128885-jak-napojit-dodavatele-z-business-pointu]
- Čas: hledání 30–60 min, schválení dodavatelem [ODHAD: 1–3 pracovní dny].

### 1.3 Zjistit nákupní cenu a sklad
- Po napojení katalogu se produkty importují do Napojse (volba: ke kontrole / automaticky schválit). Ceny a sklad jsou ve feedu dodavatele, v Napojse je vidíš u produktu. [OVĚŘENO postup importu; viditelnost ceny ODHAD, ověřit po přihlášení]
- **Zkontroluj 4 věci** (zapiš do `PROGRESS.md`):
  1. Nákupní cena **vč. nebo bez DPH** a **vč. dopravy?** (limit 545 Kč musí být včetně všeho, co platíš dodavateli).
  2. Skladem v ČR (ano/ne, kolik ks).
  3. Doba odeslání (cíl ≤ 2 prac. dny).
  4. Cena dopravy od dodavatele za 1 balík a dobírka.
- Pokud nákup > 545 Kč: produkt nesplní marži, pokračuj na záložní (aku vysavač do auta, ohřívač rukou).

### 1.4 Export feedu a napojení na Shopify
Napojse **neumí Shopify přímo**, takže:
1. V Napojse → **Propojení** → „Vlastní propojení / XML feed" → vytvoř export (nastav marži, aby prodej = 990 Kč; **ceny končí na 9**). [OVĚŘENO existence typů propojení]
2. V Shopify nainstaluj import aplikaci:

| Aplikace | Cena | Poznámka |
|---|---|---|
| **FeedFix** (Entafix) | Import Plus **24,99 $/měs.** (do 500 variant, auto-sync 30 min); Advanced 39,99 $; 7denní zkouška. Export feedů zdarma | Umí import z libovolného XML/CSV, 5,0 (311 recenzí). Že přímo čte feed Napojse, **nebylo ověřeno**, zkoušej 7 dní zdarma. [OVĚŘENO cena: https://apps.shopify.com/entafix-custom-xml-feeds?locale=cs] |
| Product XML Import (MyShop) | od 4,99 $/měs. | Levnější záloha, 4,5 (9 recenzí). [OVĚŘENO: https://apps.shopify.com/product-xml-import?locale=cs] |

- Pro 1–3 produkty **nemusíš žádnou aplikaci**: produkt zadáš ručně do Shopify (fotky a popis z feedu) a sklad hlídáš ručně. Aplikace se vyplatí až od ~10+ produktů. [ODHAD]
- Napojse nabízí i placené napojení „na klíč" od 1 990 Kč. [OVĚŘENO: https://napojse.cz/cenik]

### 1.5 Jak předat objednávku dodavateli
- **Zpočátku ručně** (v souladu s plánem): objednávka přijde na e-mail z Shopify → Rampi pošle dodavateli e-mail (jméno, adresa, produkt, číslo objednávky, u dobírky částku) nebo ji zadá v jeho B2B systému. Čas: 3–5 min na objednávku.
- Automat až při >10 objednávkách denně (aplikace typu DSers/Syncee nebo Make.com). [ODHAD]
- Dodavatel má v medailonku kontaktní osobu, **zeptej se ho přímo**, jak chce objednávky (e-mail / portál / API). [OVĚŘENO: medailonek obsahuje kontakt]

### 1.6 Kdo posílá, pod čím, vratky, reklamace
- Dodavatel zboží zabalí a odešle, vy se staráte o marketing. „Zákazník nepozná rozdíl" je tvrzení Napojse, **neutrální balení není garantované**, ptát se konkrétního dodavatele. [OVĚŘENO tvrzení: https://napojse.cz/dropshipping; neutralita ODHAD, nutno ověřit]
- **Otázky pro dodavatele (pošli e-mailem před prvním prodejem):**
  1. Balí bez vlastních letáků/faktur s jeho cenami? Přiloží náš dodací list?
  2. Odesílatel na štítku (my / on)?
  3. Přijímá vratky do 14 dní a **kdo platí zpáteční dopravu**?
  4. Reklamace: kdo komunikuje se zákazníkem, lhůta, výměna nebo peníze?
  5. Záruka (24 měsíců, český servis)?
  6. Co když dojde skladem po objednávce?
- **Právně:** za zákazníka odpovídá **Rampi jako prodejce** (14 dní na odstoupení, reklamace 24 měsíců). Dodavatel to musí umět obsloužit. [ODHAD obecného pravidla, viz `pravni/`]
- Do e-shopu dej adresu vratek a postup přesně podle toho, co dodavatel potvrdí.

### 1.7 Záloha (když Napojse dodavatel nevyjde)
| Služba | Fakta |
|---|---|
| **Dropareal** | Český, 33 velkoobchodů, 100 000+ produktů, e-shop od 300 Kč + DPH měsíčně, 15 dní zdarma. Je to **vlastní platforma e-shopu (Bohemiasoft)**, pro Shopify se nehodí, ale slouží jako ověření sortimentu a cen. [OVĚŘENO: https://dropareal.cz] |
| **Syncee** | Má Shopify app. Retailer Basic **39,99 $/měs.** (100 produktů, 1 dodavatel), Pro 59,99 $, Business 99,99 $; 3denní zkouška; Free plán s omezenou nabídkou. [OVĚŘENO: https://syncee.com/pricing] |
| **Dropshipping.cz** | Web dnes nevrátil obsah (prázdná odpověď). [NEOVĚŘENO] |

---

## 2. Platby

### 2.1 Shopify Payments (hlavní volba)
- **Dostupné v ČR** (od 2022). Karty Visa, Mastercard, Maestro, Amex, UnionPay + Apple Pay, Google Pay, Shop Pay. [OVĚŘENO: https://changelog.shopify.com/posts/shopify-payments-now-available-in-czechia, https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/czechia]
- **Poplatky karty:** Basic od **1,9 % + 6,50 Kč**, Grow od 1,8 % + 6,50 Kč. Přesná sazba závisí na typu karty. [OVĚŘENO: https://www.shopify.com/cz/pricing] Na 990 Kč ≈ 25 Kč [ODHAD z uvedené sazby].
- **Výplata:** v **CZK nebo EUR**, minimum 30 Kč / 1 €. Doba vypořádání: **min. 3 pracovní dny**. Bez poplatku za měnu při výplatě v CZK/EUR. [OVĚŘENO přes shrnutí stránek help.shopify.com (payouts, supported-payout-currencies); stránky samotné blokuje ochrana proti robotům, neobcházeno]
- **Co potřebuješ [RAMPI]:** jméno/obchodní jméno, adresa, **IČO**, osobní údaje a ověření totožnosti, běžný bankovní účet (ne spořicí/e-peněženka). [OVĚŘENO: podmínky Shopify Payments CZ; účet z komunitního fóra, ODHAD]
- Čas: aktivace 10 min + ověření [ODHAD: 1–3 dny]. Shopify si může držet rezervu a pozdržet výplaty nového obchodu. [OVĚŘENO: podmínky, odst. o účtu rezerv]
- Cena: 0 Kč za aktivaci.

### 2.2 Alternativy
| Brána | Poznámka |
|---|---|
| **Comgate** | Shopify app zdarma, poplatky individuálně. Starší tarif Easy: 0,9 % + 1 Kč karty, měsíčně 100 Kč (zdarma nad 100 000 Kč obratu), tarif z 2023 a **může být zastaralý**. Při cizí bráně Shopify účtuje navíc až 2 % transakční poplatek. Apple/Google Pay přes Comgate na Shopify nefungují. [OVĚŘENO: https://apps.shopify.com/comgate-payments?locale=cs, https://help.comgate.cz/docs/en/shopify; rozpor v Apple Pay k ověření] |
| GoPay, ThePay | Nehledal jsem, **neověřeno**. Vhodné pro bankovní převody (české banky). |

- **Doporučení:** start se Shopify Payments (jedna věc, bez příplatku 2 %). Comgate/banky přidat později kvůli bankovním tlačítkům. [ODHAD]

### 2.3 Dobírka (COD)
- Shopify: *Settings → Payments → Manual payment methods → Cash on Delivery*. Zákazník vidí instrukce, objednávka zůstane „pending", ručně označíš „paid". [OVĚŘENO: https://help.shopify.com/cs/manual/fulfillment/managing-orders/payments/pending-payments]
- **Poplatek za dobírku** Shopify neumí sám, potřeba app: Payflow (existuje free plán), CODfee od 5 $/měs., COD Fee Pro 7,99 $/měs. [OVĚŘENO: https://apps.shopify.com/payflow?locale=cs, https://apps.shopify.com/codfee-set-codfee?locale=cs]
- Pro Zásilkovnu musí být metoda pojmenovaná přesně „Cash on Delivery", jinak se dobírka nepřenese. [OVĚŘENO: https://intercom.help/happyapps/en/articles/9579888-how-to-set-up-cash-on-delivery-dobirka]
- Doporučení: dobírku **zpočátku nabídnout** (v ČR běžná), s poplatkem ~30–40 Kč [ODHAD]; rizikové (nepřevzaté balíky = platíš dopravu tam i zpět). [OVĚŘENO riziko: https://www.shopify.com/cz/blog/dobirka]

### 2.4 Měny CZK / EUR pro SK
- Shopify Payments: prodej ve 133 měnách, výplata v CZK nebo EUR. [OVĚŘENO: changelog]
- Doporučení: základní měna **CZK**, pro SK trh *Settings → Markets* přidat Slovensko s cenou v **EUR** (kurz zaokrouhlit, ceny končí na ,99 / ,90 [ODHAD]). Konverzní poplatek při jiné měně výplaty existuje (výše neověřena). Slovenský překlad/obsah řešit až po první prodeji do SK.

---

## 3. Doprava

### 3.1 Zásilkovna (Packeta)
- Shopify nemá oficiální nativní app od Zásilkovny; používají se aplikace třetích stran. Ceny:

| Aplikace | Cena |
|---|---|
| Zásilkovna Pick-up Points (alpha) | 5 $/měs. (málo recenzí) |
| Nouta (PPL + Zásilkovna) | 9,77 $/měs. |
| Export Orders to Zásilkovna (Digismoothie) | od 9,99 $/měs. (výdejní místa), Komplet 19,99 $ s API a dobírkou |
| ShipD (happyapps.cz) | od 9,99 $/měs. |

[OVĚŘENO: výsledky z Shopify App Store, např. https://apps.shopify.com/export-orders-to-zasilkovna-cz?locale=cs, https://apps.shopify.com/packeta?locale=cs]
- **Pozor:** mimo Shopify Plus se výdejní místo vybírá **až po zaplacení** (na děkovné stránce), ne přímo v pokladně. [OVĚŘENO: popis aplikací]
- Smlouva se Zásilkovnou: registrace jako e-shop na https://www.zasilkovna.cz, zdarma, čas 1–3 dny [ODHAD].
- **Ceny pro e-shop:** poslední ověřená čísla z roku 2025: **72 Kč bez DPH** (malý balík, podání do Z-Boxu), 62 Kč na depu; Slovensko o pár korun víc. Velcí odesílatelé mají jiné sazby. Aktuální ceník = individuální nabídka. [OVĚŘENO: https://www.lupa.cz/clanky/co-znamena-ze-zasilkovna-zdrazuje-pro-e-shopy-muze-cena-dopravy-skocit-na-nasobky/; **ceník 2026 nenalezen**]
- Alternativy: Balíkovna od 1. 11. 2026 výdejní místo **89 Kč** (s dobírkou 108 Kč); PPL dobírkový poplatek 46 Kč do 1 000 Kč. [OVĚŘENO: https://www.arecenze.cz/clanky/balik-od-ceske-posty-si-cesi-nove-vyzvednou-i-v-z-boxu-zasilkovny-dobirku-ale-musi-zaplatit-predem-online/, https://www.ppl.cz/documents/d/guest/ppl-cz-cenik-platny-od-1-6-2026]

### 3.2 Kdo platí dopravu dodavateli
- **Jde o dvě různé dopravy:** (a) dodavatel → zákazník (posílá dodavatel svým dopravcem, jeho cenu najdeš v medailonku/feedu, bývá v nákupní ceně nebo se připočítá), (b) vlastní Zásilkovna se u dropshippingu zpravidla **nepoužívá**. Tvoje „doprava" v Shopify je jen cena, kterou účtuješ zákazníkovi. [ODHAD, ověřit u dodavatele otázkou 1.3 bod 4]
- Pokud dodavatel posílá vlastním dopravcem (PPL/DPD/Zásilkovna), Zásilkovnu/app za 10 $ **nepotřebuješ**. Do Shopify stačí ceny dopravy zadat ručně a výdejní místa zatím vynechat.

### 3.3 Návrh ceny dopravy (ODHAD, přepočítat po zjištění nákupu a dopravy)
Cíl 45 % čistého zisku z 990 Kč = 445 Kč.

| Položka | Kč |
|---|---|
| Prodej | 990 |
| Nákup max (vč. dopravy dodavatele?) | −545 |
| Poplatek platební brány (1,9 % + 6,50) | −25 |
| **Zisk při dopravě zdarma, pokud doprava není v 545** | **≈ 420 − doprava (≈ 87 Kč s DPH)** → **≈ 333 Kč = 34 %** |
| Zisk, když nákup 545 už dopravu obsahuje | ≈ 420 Kč = 42 % |

- I při nákupu max 545 Kč se **45 % bez reklamy nedosáhne** (≈ 42 %, a jen když nákup už zahrnuje dopravu dodavatele). To je v souladu s dřívějším zjištěním v `PROGRESS.md`. Dobírkový poplatek pro zákazníka (+30–40 Kč) a doprava účtovaná zákazníkovi rozdíl zmenší.
- **Návrh:** doprava **79 Kč** (výdejní místo) / 109 Kč (kurýr, dobírka +30 Kč); **doprava zdarma od 1 500 Kč** (u 2 ks a doplňků), aby základní produkt za 990 Kč nesnižoval marži. [ODHAD]
- Všechny sazby zadat do *Settings → Shipping and delivery* shodně s `pravni/doprava-a-platba.md`.

---

## 4. Shopify

### 4.1 Tarif a cena
- **Basic: 499 Kč/měs. (platba ročně) nebo 670 Kč/měs. (měsíčně).** Grow 1 370 / 1 830 Kč. [OVĚŘENO: https://www.shopify.com/cz/pricing]
- **Akce:** 3 dny zdarma, poté **25 Kč/měs. po dobu 3 měsíců**. [OVĚŘENO: https://www.shopify.com/cz/pricing]
- Doporučení: **měsíční Basic** (bez závazku, 3× 25 Kč = 75 Kč na začátku), roční až po prvních prodejích. Cena u DPH: viz kap. 5 (ceny jsou uváděny bez/včetně? na stránce neuvedeno, **ověřit při objednávce**).
- Čas: založení obchodu 10 min. **[RAMPI]**
- Pozn.: náhledový obchod „Domovík" už existuje; krmítko v něm vyměnit za čistič.

### 4.2 Čeština
- *Settings → Languages* → přidat **Čeština** (překlad checkoutu je zdarma); motiv přeložit v *Online store → Themes → Edit default theme content*. Čas ≈ 30–60 min. [ODHAD postupu z běžné práce se Shopify]
- Pokladna: text tlačítka „Objednat s povinností platby" a odkaz na OP (viz `pravni/kontrolni-seznam.md` body 3 a 4).

### 4.3 Doména
- **.cz u Wedosu ≈ 193,60 Kč/rok** (i prodloužení; červenec 2026). [OVĚŘENO: https://www.testado.cz/registratori-domen/]
- Kde: https://www.wedos.cz → objednat doménu → v Shopify *Settings → Domains → Connect existing domain* → nastavit DNS (A záznam 23.227.38.65 a CNAME `shops.myshopify.com`, hodnoty **ověřit v Shopify při připojení**). Čas 15 min + propagace až 24 h. **[RAMPI]**
- Alternativa: doménu koupit přímo v Shopify (cena v admin, neověřeno). [NEOVĚŘENO]
- Zboží/kontakt: potřebuješ e-mail na doméně (info@…), řešit u Wedosu nebo přeposíláním.

### 4.4 Právní stránky, cookies, e-maily
- Texty už jsou v `pravni/`. Vložit do *Settings → Policies* (Refund, Privacy, Terms, Shipping) a do patičky. Čas 30 min.
- Cookie lišta: *Settings → Customer privacy* → banner, region CZ/SK = souhlas předem. TikTok pixel až po souhlasu. Čas 20 min.
- E-mailové šablony: *Settings → Notifications*; po zapnutí češtiny se převezmou české výchozí texty, **přečíst** a upravit podpis (jméno, IČO, kontakt). Čas 30 min. [ODHAD]
- Údaje prodejce vyplnit místo [JMÉNO], [IČO] … (viz kontrolní seznam bod 1).

### 4.5 Testovací objednávka
1. Zapnout *Bogus Gateway* nebo testovací režim Shopify Payments (Shopify Payments → Test mode). [ODHAD: v CZ se test mode vypíná po aktivaci Payments, ověřit]
2. Objednat na mobilu: CZ adresa, dobírka, karta, SK adresa.
3. Zkontrolovat: e-mail zákazníkovi, e-mail Rampimu, doprava, cena, odkaz na OP, cookie lišta.
4. Test objednávku zrušit/archivovat. Čas 30–60 min. Dělá `tester-funkcnosti`.

---

## 5. Úřady a účetnictví

### 5.1 Živnostenské oprávnění
- Volná živnost (např. „Výroba, obchod a služby neuvedené v přílohách 1 až 3 živnostenského zákona", obor „Zprostředkování obchodu a služeb" / „Maloobchod" [ODHAD, obor potvrdit s účetní]).
- Kde: **Portál občana → Jednotný registrační formulář** nebo https://www.rzp.cz. Přihlášení bankovní identitou (BankID) nebo datovou schránkou. [OVĚŘENO: https://portal.gov.cz/sluzby-vs/S757]
- **Poplatek: 1 000 Kč** (oficiálně); iDoklad/Fakturoid uvádí online 800 Kč, rozpor, ověřit při platbě. [OVĚŘENO: https://portal.gov.cz/sluzby-vs/establishing-a-trade-licence-S757; https://www.fakturoid.cz/almanach/zacatky-podnikani/zivnost-povinnosti]
- Doba: zápis do 5 pracovních dnů, IČO přijde e-mailem/SMS. [OVĚŘENO: https://www.idoklad.cz/blog/detailni-navod-jak-ziskat-zivnostensky-list]
- Papírový list už není, dokladem je výpis z živnostenského rejstříku. [OVĚŘENO: Fakturoid]
- Pozor na falešné výzvy k platbě od „registrů" (spam). [OVĚŘENO: Fakturoid]
- **Po vzniku živnosti [RAMPI]:** oznámit se na **finančním úřadu** (v jednom formuláři přes JRF), **zdravotní pojišťovně a OSSZ** (u vedlejší činnosti platí jiné podmínky). Termíny a částky ověřit u účetní.

### 5.2 DPH: neplátce, identifikovaná osoba (nejdůležitější)
- **Neplátce** do obratu **2 000 000 Kč** za 12 měsíců. [Podle `pravni/kontrolni-seznam.md` bod 11, zdroj businessinfo.cz, **neověřeno dnes**.]
- **Identifikovaná osoba (§ 6h zákona o DPH):** neplátce se jí stává, když **přijme službu od zahraničního dodavatele** s místem plnění v ČR (reverse charge), **registrace do 15 dnů**. Nemá nárok na odpočet, podává přiznání jen za měsíce, kdy mu vznikla povinnost, kontrolní hlášení nepodává. [OVĚŘENO: https://portal.pohoda.cz/dane-ucetnictvi-mzdy/dph/poskytovani-sluzeb-do-zahranici-z-pohledu-dph, https://www.fakturoid.cz/almanach/dane/identifikovana-osoba, https://money.cz/podnikani/identifikovana-osoba]
- **Co to znamená pro Rampiho:** Shopify (Irsko), TikTok reklamy (Irsko), Higgsfield, aplikace (USA) jsou služby ze zahraničí. **Neověřil jsem**, zda Shopify účtuje irské DPH (pak povinnost nevzniká), nebo fakturuje bez DPH (pak ano). Obecný zdroj uvádí, že neplátce bez DIČ je bráno jako „nepodnikatel" a dostane DPH státu dodavatele, ale odpověď byla za paywallem. [NEOVĚŘENO: https://www.dauc.cz/detail-otazky/43665/faktura-z-irska-s-ceskym-dic-a-ceskym-dph]
- **Akce:** hned po první faktuře od Shopify/TikTok (1 den po založení) **zeptat se účetní** nebo finančního úřadu. Zapsat do kalendáře: **15 dní od 1. přijaté služby**.
- Dodavatel v ČR fakturuje s DPH, neplátce DPH neodečítá, takže **nákup 545 Kč je cena vč. DPH** (ověřit, jestli to tak Napojse feed zobrazuje). [ODHAD]

### 5.3 OSS pro Slovensko
- Společný limit **10 000 EUR ročně** na prodeje spotřebitelům do ostatních států EU; do limitu se účtuje DPH ČR, po překročení DPH SK a registrace do OSS. [Dle `pravni/kontrolni-seznam.md` bod 12; **neověřeno dnes**.] Fakturoid potvrzuje, že prodej koncovým zákazníkům v EU se řeší přes OSS, ne identifikovanou osobou. [OVĚŘENO: https://www.fakturoid.cz/almanach/slovnicek/dec]
- Sledovat obrat SK měsíčně v Shopify Analytics.

### 5.4 EET a evidence
- **EET neplatí** [z paměti: zrušena 2023, **neověřeno dnes**; u internetového prodeje se nikdy neuplatňovala].
- **Evidence příjmů:** stačí daňová evidence nebo paušální výdaje (zvolit u účetní/daňového poradce). Uchovávat: faktury od dodavatele, výpisy plateb z Shopify, faktury za Shopify/TikTok. Pro začátek stačí tabulka + Fakturoid/iDoklad (cena neověřena). [ODHAD]
- Daň z příjmů, zdravotní a sociální: **konzultace s účetní před prvním prodejem** (1–2 h, [ODHAD cena 800–1 500 Kč]).

---

## 6. Pořadí kroků

### Dnes večer (zdarma, 1–2 h)
1. Zkontrolovat a odsouhlasit tento návrh, zvolit **Rampiho „ano"** na zakládání účtů.
2. **Registrace Napojse** (30 dní zdarma) → Business Point → najít čistič v ČR → poslat žádost o napojení. **[RAMPI]**
3. Napsat dodavateli otázky z kap. 1.6 a zjistit nákupní cenu vč. dopravy.
4. Zavolat/napsat účetní: DPH (identifikovaná osoba), obor živnosti, OSS. [ODHAD: 1 e-mail]

### Tento týden
| Den | Krok | Poznámka |
|---|---|---|
| Po–Út | **Živnost** online (1 000 Kč) a čekat na IČO | Bez IČO nejde Shopify Payments |
| Út | Schválení dodavatele + ověření ceny ≤ 545 Kč | Jinak záloha |
| St | Wedos doména .cz (≈ 194 Kč), e-mail | |
| St | Shopify Basic (3 měs. za 25 Kč), čeština, produkt, právní stránky, cookie lišta | `web-designer`, `pravni-kontrola` |
| Čt | Finanční úřad, ZP, OSSZ, registrace Shopify Payments (IČO, účet) | **[RAMPI]** |
| Čt–Pá | Doprava, dobírka, testovací objednávka, tester + bug-lovec | |
| Pá | **Kritik** → Rampi schválí publikaci | |
| Po (další) | Zveřejnění, první TikTok video (organicky) | |

---

## 7. Náklady na start (tabulka)

| Položka | Jednorázově | Měsíčně | Zdroj / stav |
|---|---|---|---|
| Živnostenský list (ohlášení) | 1 000 Kč (nebo 800) | | OVĚŘENO |
| Shopify Basic | | 25 Kč × 3, pak 670 Kč (499 Kč při ročním placení) | OVĚŘENO |
| Doména .cz (Wedos) | 194 Kč / rok | | OVĚŘENO |
| Napojse | 0 Kč 30 dní | 490 Kč + DPH ≈ 593 Kč | OVĚŘENO |
| Import app (FeedFix Import Plus) | | ≈ 24,99 $ (≈ 600 Kč [ODHAD kurz]) | OVĚŘENO cena; **nepotřeba pro 1 produkt** |
| COD fee app | | 0 (Payflow free) – 8 $ | OVĚŘENO |
| Zásilkovna app | | ≈ 10 $ (jen pokud ji budeš používat) | OVĚŘENO |
| Platební brána | | 1,9 % + 6,50 Kč z každé platby | OVĚŘENO |
| Účetní (konzultace / vedení) | [ODHAD] 800–1 500 Kč | [ODHAD] od ~800 Kč | NEOVĚŘENO |
| **Minimum na start (bez aplikací a účetní)** | **≈ 1 200 Kč** | **≈ 25 + 0 Kč první 3 měs. (+ Napojse po 30 dnech)** | součet výše |
| **Realistický start (s účetní a Napojse)** | **≈ 2 500–3 500 Kč** | **≈ 1 100–1 700 Kč** | ODHAD |

Neobsahuje: reklamu (od 50 $/den až po prvním funkčním videu), Higgsfield kredity, vzorek produktu pro natáčení (ODHAD 545 Kč), pojistné OSVČ.

---

## 8. Seznam zdrojů
- Napojse: https://napojse.cz/cenik, https://napojse.cz/dropshipping, https://napojse.cz/napojse-business-point, https://napojse.cz/faq, https://napoveda.napojse.cz
- Shopify: https://www.shopify.com/cz/pricing, https://www.shopify.com/cz/international/pricing, https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/czechia, https://www.shopify.com/cz/legal/terms-payments/cz
- Aplikace: https://apps.shopify.com/entafix-custom-xml-feeds?locale=cs, https://apps.shopify.com/product-xml-import?locale=cs, https://apps.shopify.com/comgate-payments?locale=cs
- Dodavatelé: https://dropareal.cz, https://syncee.com/pricing
- Úřady/DPH: https://portal.gov.cz/sluzby-vs/S757, https://www.fakturoid.cz/almanach/dane/identifikovana-osoba, https://portal.pohoda.cz/dane-ucetnictvi-mzdy/dph/poskytovani-sluzeb-do-zahranici-z-pohledu-dph
- Doprava: https://www.lupa.cz/clanky/co-znamena-ze-zasilkovna-zdrazuje-pro-e-shopy-muze-cena-dopravy-skocit-na-nasobky/, https://www.ppl.cz/documents/d/guest/ppl-cz-cenik-platny-od-1-6-2026
- Doména: https://www.testado.cz/registratori-domen/
