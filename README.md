# terrafortuna.ch (neue Seite)

Statische Seite mit Astro. React läuft nur beim Build (die Seiten wurden aus der alten
Next.js-Seite übernommen, `src/legacy/`), im Browser kommt kein React an.

## Bilder

- Originale liegen **nicht im Git**, sondern in `../bilder/` (Ordner `Terra Fortuna/bilder`).
- `npm run images` erzeugt daraus AVIF + WebP in mehreren Breiten (`public/_img/`, Manifest
  `src/generated/images.json`). Läuft automatisch vor `dev` und `build`, bereits erzeugte
  Varianten werden übersprungen.
- Im Code Bilder wie bisher mit Pfad angeben (`"/bild.jpg"`), `<Img>` macht daraus
  `<picture>` mit `srcset`/`sizes`; der Browser lädt nur die passende Grösse.

## Sprachen

Jede Seite gibt es als `/pfad` (DE) und `/it/pfad` (IT). Texte stehen wie bisher in den
`translations`-Objekten der Seiten.

## Momente

- Studio (PWA) unter `/studio/`: auf dem Android-Telefon installieren, dann im Teilen-Menü
  «Terra Fortuna» wählen. Foto wird auf dem Telefon verkleinert, EXIF/GPS fällt weg.
- `server/momente.py` (nur Python-Standardbibliothek) speichert Momente auf das Volume und
  erzeugt `index.json` und HTML-Fragmente; nginx bindet diese per SSI ein.
- Seite `/momente`: neueste zuoberst, Endlos-Scroll, Zeitleiste zum Ziehen.

## Lokal testen

    npm run build
    MOMENTE_PASSWORD=test MOMENTE_SECRET=$(openssl rand -hex 32) COOKIE_SECURE=0 \
      MOMENTE_DIR=.cache/momente PORT=8090 python3 server/momente.py --static dist

dann http://localhost:8090 (Studio: http://localhost:8090/studio/, Passwort `test`).

## Release

`scripts/release.sh`: baut und ersetzt den Branch `deploy` durch einen einzigen Commit
(`site/` + `server/`). Der Cluster (`taloslinux/apps/terrafortuna/website.yaml`) holt ihn
innert ~30 s.
