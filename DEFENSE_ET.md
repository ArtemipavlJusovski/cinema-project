# KINO — kaitsmise juhend

## Eesmärk
KINO on kino pileti broneerimise õppeprojekt. Kasutaja saab valida filmi, seansi ja istekohad, teha näidismakse valiku ning saada andmebaasis salvestatud broneeringu ja PDF-pileti. Päris makseid ei tehta.

## Tehniline ülesehitus
- Next.js App Router ja React: kataloog, seansid, istekohtade valik, kinnituse vaade, pilet.
- HTTP API: seansside andmed, POST /api/bookings, pileti leidmine, administraatori autentimine ja kataloogi täiendamine.
- SQLite: movies, sessions, bookings ja seats. Võõrvõtmed, unikaalne (session_id, seat), tehing kogu broneeringu jaoks.
- Hind arvutatakse serveris sentides, kliendi saadetud hinda ei usaldata. Kaks samaaegset sama istekoha broneeringut annavad ühe 201 ja ühe 409.
- Administraator: keskkonnamuutujas olev parool ning allkirjastatud HttpOnly küpsis. Vaatab filme, seansse ja tellimusi, lisab filme ja seansse.
- PDF ja QR-kood: QR sisaldab broneeringu ID-d; pilet on demopilet.

## 5–7 minuti demonstratsioon
1. Käivita rakendus README järgi; ava avaleht ja filmide kataloog.
2. Vali film ning üks järgmistest seanssidest. Vali kaks istekohta; näita hinna muutumist.
3. Vali näidismakse viis, kinnita broneering. Selgita, et reaalse raha ülekandmist ei toimu.
4. Näita QR-koodi, laadi PDF-pilet alla; värskenda lehte, et näidata salvestatud broneeringut.
5. Ava sama seanss ja näita, et broneeritud kohad pole enam valitavad. Ava „Minu piletid“.
6. Ava admin-vaade, logi sisse enda määratud parooliga, näita tellimust ja lisa uus seanss.
7. Selgita testitulemusi ja piiranguid.

## Võimalikud küsimused
- Miks SQLite? Üks fail ja lihtne kohalik käivitus, ilma välise teenuse võtmeteta. Andmed püsivad failis. Supabase oli algses harus poolik; olemasolevat pilveandmebaasi ei muudetud.
- Kuidas väldid topeltbroneeringut? Andmebaasi unikaalne võti ning BEGIN IMMEDIATE tehing. Kõik kohad salvestatakse korraga või ei salvestata ühtki.
- Kas makse on päris? Ei, valitud makseviis salvestatakse ainult demona.
- Kas see on tootmiskõlblik? Ei. Vajalikud oleksid turvaaudit, HTTPS, autentimise tugevdamine, päris makse- ja e-posti teenused ning majutuse püsiv salvestus.

## Kontrollimise tulemused
23.12.2026 kohalik test: Next.js production build (webpack) ja TypeScript kontroll läbisid; 5 unit/andmekihi testi, 9 HTTP API testi ja 4 Chromium E2E testi läbisid. E2E kontrollis kogu broneeringu teekonda, PDF-faili päist, lehe värskendamist, isiklikke pileteid, hõivatud istekohti ning administraatori sisselogimist ja väljalogimist. Tulemused ei tähenda kogu koodi 100% katvust. Päris e-posti ja makseid ei testitud.
