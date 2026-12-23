# KINO – automaattestide aruanne

**Artemi Pavljukovski, K-TA-23B · 23.12.2026**

Individuaalse projekti testide esialgne lahendus AI abiga; individuaalse töö aktsepteerimine sõltub õpetaja kinnitusest. Testiti olemasoleva Next.js-i rakenduse koodi, mitte eraldi näidisrakendust. Testkeskkond oli kohalik, päris makseid, e-kirju ega andmebaasi mutatsioone ei tehtud.

## Käivitamine

Node 24. `npm ci --legacy-peer-deps`; `npm install --no-save --package-lock=false --legacy-peer-deps playwright-core@1.66.1`; `npx playwright-core install chromium`.

- Ühiktestid: `node --test --experimental-test-coverage --test-coverage-include='lib/order-payment.ts' --test-coverage-include='app/data/movies.ts' tests/unit.test.mjs`
- API ja E2E: `bash tests/run-local.sh` (käivitab Next.js dev-serveri lokaalselt; testandmetega). Soovi korral `CHROMIUM_PATH` keskkonnamuutujaga olemasolev Chromium.
- CI: GitHub Actions, `KINO automated tests`.

## Kontrollitud stsenaariumid

| Tase | Stsenaariumid | Tulemus |
| --- | --- | --- |
| Ühik | Tühi/tundmatu makseviis; kolm lubatud makseviisi; URL-i parameetrite säilitamine ja erimärkide kodeerimine; puuduvad väljad; filmide ID-d ja seansside andmed | 7/7 |
| API (päris HTTP, kohalik Next.js) | Puuduv/tühi e-post (400); vigane JSON (tegelik 500); vale testparool (401); õige testparool (200) | 5/5 |
| E2E (Chromium) | Avaleht → filmide kataloog; makseviisita jätkamine; kaardi, PayPali ja Apple Pay valik → kinnituse vaade | 5/5 |

Node V8 mõõdetud ühiktestide katvus: `lib/order-payment.ts` ja `app/data/movies.ts` – ridade, harude ja funktsioonide katvus 100%. See ei ole kogu rakenduse katvus. API integratsioonitestide funktsionaalne katvus on ülal toodud viis stsenaariumi kahe HTTP otspunkti kohta; integratsioonitestide struktuurne koodikatvus ei ole mõõdetud.

## Leitud probleemid ja piirangud

- Makse kinnituse URL koostati toorväärtustest; filmi pealkirjas olev `&` võis rikkuda päringu parameetrid. Eraldasin URL-i koostamise testitavasse funktsiooni `confirmationPath` ja kasutasin `URLSearchParams`, ebasobiv makseviis on keelatud.
- Vigane JSON annab e-kirja API-s 500, mitte kliendivea 400. Test fikseerib tegeliku vastuse; see on parandusettepanek, mitte väide et 500 oleks ideaalne.
- `tsc --noEmit` leidis olemasolevates admin-lehtedes tühjad moodulid, vale Supabase import, ühildumatud Props ning filmi seansside tüübi probleemi. Üldine TypeScript kontroll ei ole roheline.
- E-kirja tegelikku saatmist, välist Supabase teenust, päris makseid ja kogu istmete broneerimise voogu ei testitud. Kataloogi E2E kontrollib teksti ja navigeerimist, mitte pilte; kohalik lähtekoodi koopia ei sisaldanud binaarpilte.
- Testid ei hõlma kõiki rakenduse funktsionaalseid nõudeid. Täiendavalt oleks vaja eraldatud testandmebaasi, broneeringu konkurentsusteste ja e-kirja teenuse mock'i.
