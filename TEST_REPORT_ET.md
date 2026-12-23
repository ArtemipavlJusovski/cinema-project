# KINO — automaattestide aruanne (kaitsmise versioon)

23.12.2026 — Node.js 24, Next.js 16, Chromium. Testid kasutasid eraldi ajutist SQLite faili. Päris e-kirju ega makseid ei saadetud.

| Kontroll | Tulemus |
|---|---|
| Unit + andmekihi testid | 5/5 |
| HTTP API | 9/9 |
| Chromium E2E | 4/4 |
| TypeScript ja Next.js tootmisbuild | Läbis |

Testid: makseviisi valideerimine, andmete säilimine, serveri hinnakalkulatsioon, SQLite salvestus ja transaktsiooni rollback, vigased kohad/JSON, puuduv seanss ja pilet, samaaegne topeltbroneering (201/409), administraatori kaitse, kataloogi muutmine, e-posti demopiirang, kogu ostuteekond, PDF allalaadimine (%PDF), värskendus, minu piletid, admin login/logout. Parandati ka URL-i kodeerimisest põhjustatud 404 seansi lehel (kasutatakse URL-ohutut ID-d). Struktuurne kogukatvus ei ole mõõdetud.

Käivitus: README.md. Kaitsmise skript: DEFENSE_ET.md. Algsete kahe PR-i töö on koondatud uuendatud demo harusse. Tegelik avalik majutus ja tootmisteenus ei ole valideeritud.
