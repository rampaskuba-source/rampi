# IPL epilátor – dodavatel a cena (Lumora, EU, EUR) – 2026-11-30

**Verdikt:** Ověřený dodavatel, který splňuje VŠE (sklad v EU, ≤ 7 prac. dnů, cena do ~30 € vč. dopravy, CE + EN 60335-2-113), **zatím nemáme**. Nejpravděpodobnější cesta je **CJdropshipping se skladem DE/PL**, ale cenu a sklad u konkrétního kusu musí Rampi ověřit po přihlášení (CJ blokuje roboty, viz níže). Syncee (jediná veřejně čitelná EU nabídka) **neprojde cenou**.

## Co šlo ověřit a co ne
- **Čteno živě:** produktové stránky Syncee (curl, 2026-11-30) – údaje o skladu, dopravě a ceně jsou ve **veřejném zdrojovém kódu stránky**. V rozhraní je ale cena „zamčená“ (Sign up / Log in), proto ji ber jako orientační a po přihlášení ověř.
- **BLOKOVÁNO (neobcházeno):** CJdropshipping (přesměrování na ověření „validation.html“ = ochrana proti botům), Merkandi (403), Syncee vyhledávací API (zamítnuto). Údaje z CJ a Merkandi jsou jen z **úryvků vyhledávače** → označeno ODHAD/NEOVĚŘENO.
- Kurzy pro převod = ODHAD: 1 USD ≈ 0,86 € (nejde o ověřený kurz), 1 € ≈ 25 Kč.

## Možnost 1 – CJdropshipping, sklad Německo/Polsko (DOPORUČENO k ověření)
- **Produkt:** „IPL Laser Hair Removal Machine“ – v úryvku vyhledávače má štítek **„Deutschland Lagerhaus“** (sklad DE) a variantu EU zástrčky: https://cjdropshipping.com/product/ipl-laser-hair-removal-machine-p-1458007799828189184.html ; další listing: https://cjdropshipping.com/product/ipl-laser-hair-removal-machine-p-DF10AD08-7C43-4A17-AF9A-17E3D043A0A5.html
- **Nákupní cena: NEOVĚŘENO (za ochranou proti botům).** Orientace z úryvků vyhledávače CJ: „New IPL Private Model Hair Removal Device“ **26,76 $**, „Home Painless IPL…“ **53,58 $**; IPL ze skladu Austrálie **31,90–43,84 $** (zdroj: https://cjdropshipping.com/search/hair+removal.html a výpis AU skladu CJ). U žádné z těchto cen není potvrzený sklad v EU.
- **Doprava ze skladu DE/PL do CZ/DE: NEOVĚŘENO.** CJ Shopify app uvádí „general delivery time of 2–3 days“ z lokálního skladu (bez upřesnění, který sklad). Třetí strany: DE sklad 3–7 dní po DE (nejde o oficiální údaj CJ). CJ sám píše, že „sklad v DE“ ≠ „tenhle SKU je skladem v DE“ – nutno ověřit u konkrétní varianty.
- **Certifikace:** CE / EN 60335-2-113 / senzor tónu pleti – NEOVĚŘENO, vyžádat od agenta CJ.
- **Pověst:** největší dropshipping platforma, oficiální Shopify aplikace „CJdropshipping“; vlastní sklady Frankfurt (DE) a Polsko (zdroj: blog CJ „CJdropshipping for Germany Dropshipping Sellers“, „CJ's Global Warehouses“). Hodnocení v aplikaci jsem nečetl.
- **Shopify:** přímá aplikace, objednávky se předávají automaticky (po zaplacení objednávky v CJ).
- **Podmínka:** projde jen když **cena + doprava z EU skladu ≤ 33 €** (při prodejní ceně 99 €).

## Možnost 2 – Syncee „Fulfilled by Syncee“ – InnovaGoods Ipylator (NEPROJDE cenou)
- **Odkaz:** https://syncee.com/product/509348_78316_402649/intense-pulsed-light-hair-remover-with-accessories-ipylator-innovagoods
- **Sklad:** Maďarsko (warehouseLocation „Hungary“ v datech stránky); dodává do celé EU.
- **Nákup:** **50,07 €** (paymentCurrency EUR; ze zdrojového kódu stránky, v UI za přihlášením → ověřit). Doporučená MOC dodavatele 85,12 $.
- **Doprava (z dat stránky):** CZ **16,07 €**, DE **12,78 €**, PL 16,80 €, FR 18 €, IT 17,54 €, NL 15,76 €; **4–7 dní**.
- **Celkem CZ: 66,14 € / DE: 62,85 €** → pro 3× by prodej musel být ≥ 199 €. **Neprojde.**
- **Parametry:** 999 999 záblesků, ≥ 530 nm, 5 úrovní 4–8 J/cm², auto/manuál, ochrana očí (bliká jen při kontaktu s kůží), brýle UV400 + holicí strojek, návod v 24 jazycích vč. CZ/DE/PL. **Senzor tónu pleti není uveden.** CE/EN 60335-2-113 na stránce neuvedeno.
- **Pověst:** dodavatel 4,2/5 (2 308 hodnocení) na Syncee; objednávek u produktu „0“; **zásoba „QTY 0“** v den kontroly. Obrázky a SKU (V0103606, BigBuy ID 402649) ukazují, že zboží pochází z **BigBuy** → v rozporu s pravidlem „BigBuy ne“.
- **Shopify:** aplikace Syncee (automatická synchronizace a objednávky).

## Možnost 3 – Merkandi, zásoba v Polsku (jen záloha, není to dropshipping)
- **Odkaz:** https://merkandi.us/products/ipl-laser-hair-removal-device-sku-7012-stock-in-pl/1419576 (stránka vrací 403, údaje z úryvku vyhledávače → NEOVĚŘENO)
- **Cena:** **20,07 $/ks bez DPH** (≈ 17,3 € ODHAD kurzu), min. **2 ks**, 1 000 ks skladem, expedice 2 dny z PL, 5 % sleva na 1. objednávku.
- **Problém:** B2B burza (nákup zásob), žádná Shopify aplikace, identita prodejce za přihlášením, certifikace neznámé. Odporuje pravidlu „bez skladu“ → použít jen když se prodejce zeptá a nabídne dropshipping.
- (Značkový Blow/Beurer 44-480 na Merkandi 32,12 $/ks bez DPH – značka, ne neznačkový kus.)

## Pozor na cenu konkurence v EU
V Polsku se značkové levné IPL prodávají za **179–236 zł** (Blow 44-480, ≈ 42–55 € ODHAD kurzu) a Oromed ORO-IPL ICE za **249–280 zł**; Concept IL3000 v CZ od 2 092 Kč. Neznačkový kus za 99 € musí prodat reklama a funkce (chlazení, 999k záblesků, senzor pleti) – riziko, že zákazník najde levnější značku.

## Navržená cena a kalkulace (vzorec dodavatel-cenar, ceny s DPH)
**Prodej 99 €**, balíček **2 ks za 179 €**. Max. nákup vč. dopravy pro 3× = **33,00 €**.

| Nákup + doprava | Hrubá marže | Násobek | Platby (2 % + 0,26 €) | Vratky 5 % | Příspěvek před reklamou | Break-even ROAS |
|---|---|---|---|---|---|---|
| 25 € (ODHAD) | 74,00 € | 3,96× | 2,24 € | 4,95 € | 66,81 € | 1,48 |
| 30 € (strop zadání) | 69,00 € | 3,30× | 2,24 € | 4,95 € | 61,81 € | 1,60 |
| 33 € (hranice 3×) | 66,00 € | 3,00× | 2,24 € | 4,95 € | 58,81 € | 1,68 |
| Syncee 66,14 € | 32,86 € | 1,50× | – | – | – | **NEPROJDE** |

- Marže ≥ 28 € je splněna s rezervou; rozhoduje násobek 3×.
- Alternativa **89 €** jen při nákupu ≤ 29,67 €.
- **DPH:** když je Rampi plátce DPH (EU OSS), z 99 € odvede DPH (CZ 21 % = 17,18 €) → reálný příspěvek nižší (~44,6 € při nákupu 30 €). Ověřit s účetní.

## Co přesně musí Rampi udělat (cca 30 min)
1. **CJ:** cjdropshipping.com → **Sign Up** (e-mail, zdarma) → vyřešit ověření „jsem člověk“.
2. Do vyhledávání napsat **„IPL hair removal“** → vlevo filtr **Warehouse / Ship From = Germany** (pak **Poland**) → otevřít produkty (začít odkazem z Možnosti 1).
3. Na produktu zvolit variantu **EU plug**, ve výpočtu dopravy (**Shipping / Calculate**) vybrat **Czech Republic** a **Germany** → opsat: cenu produktu, cenu dopravy, dobu doručení, **Inventory v DE/PL skladu > 0**. Názvy tlačítek se mohou lišit.
4. Projde jen kus s **cena + doprava ≤ 33 €** a doručením ≤ 7 prac. dnů.
5. Přes chat s agentem (**Contact / Online chat** na produktu) si vyžádat: **CE prohlášení o shodě (LVD + EMC), RoHS, zkušební protokol EN 60335-2-113**, zda má **senzor tónu pleti**, počet záblesků a **návod v EN** (ideálně i DE/FR/PL).
6. Shopify admin → **Apps → Shopify App Store → „CJdropshipping“ → Install** → propojit s účtem CJ. Produkt pak v CJ: **List → Shopify**.
7. **Vzorek:** objednat 1 ks na vlastní adresu z EU skladu (≈ cena z bodu 3) → změřit skutečnou dobu doručení a zkontrolovat štítek CE a návod. **Platba jen s Rampiho „ano“.**
8. **Záloha, když CJ neprojde:** Syncee (zdarma registrace → hledat „IPL“, filtr ships from Europe) nebo napsat prodejci na Merkandi (SKU 7012, PL), jestli umí dropshipping a pošle CE dokumenty.

## Zdroje
- Syncee produkt (data stránky): https://syncee.com/product/509348_78316_402649/intense-pulsed-light-hair-remover-with-accessories-ipylator-innovagoods
- CJ produkty: https://cjdropshipping.com/product/ipl-laser-hair-removal-machine-p-1458007799828189184.html , https://cjdropshipping.com/search/hair+removal.html
- CJ sklady DE: https://cjdropshipping.com/blogs/cj-news/CJdropshipping-for-Germany-Dropshipping-Sellers ; https://www.cjdropshipping.com/blogs/cj-news/CJ-s-Global-Warehouses
- CJ Shopify app: https://apps.shopify.com/cucheng%E2%80%8B%E2%80%8B%E2%80%8B?locale=pl
- Merkandi PL: https://merkandi.us/products/ipl-laser-hair-removal-device-sku-7012-stock-in-pl/1419576 ; https://merkandi.us/products/44-480-ipl-blow-light-epilator/1351229
- Ceny PL: https://www.komputronik.pl/product/1029738/depilator-blow-ipl-44-480-depilator-swietlny-bialy.html ; https://mediamarkt.pl/pl/product/_depilator-oromed-oro-ipl-ice-bialo-zloty-1499988.html
- EPROLO IPL (doprava z USA, neodpovídá): https://eprolo.com/app/product/IPL-Hair-Removal-for-Women-Men-At-Home-Permanent-Painless-Hair-Remover-Device-for-Facial-Whole-Body-Upgraded-to-999%2C999-Flashes
