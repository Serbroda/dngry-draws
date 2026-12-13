# dngry draws

Statischer Blog mit [Astro](https://astro.build), Markdown und MDX. Läuft auf GitHub Pages und
als Docker-Container (nginx).

## Lokal entwickeln

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # baut nach ./dist
npm run preview  # zeigt den Build lokal an
```

## Beiträge schreiben

Lege eine `.md`- oder `.mdx`-Datei in `src/content/blog/` an und stelle dem Dateinamen das Datum
voran, damit der Ordner chronologisch sortiert ist. Das Datum erscheint nicht in der URL
(`2026-12-12-mein-beitrag.mdx` → `/blog/mein-beitrag/`). Die Reihenfolge auf der Seite bestimmt
weiterhin `pubDate` im Frontmatter.

Haben zwei Beiträge hinter dem Datum denselben Namen, bekämen sie dieselbe URL. Setze dann bei
einem von beiden `keepDateInUrl: true` ins Frontmatter; seine URL behält das Datum
(`/blog/2026-12-12-mein-beitrag/`).

```mdx
---
title: 'Titel des Beitrags'
description: 'Ein Satz für Übersicht und RSS.'
pubDate: 2026-12-12
category: 'Spielbericht' # optional: Typzeile der Karte, Standard "Beitrag"
colors: [G, U] # optional: Farbidentität (W, U, B, R, G), leer = farblos
draft: true # optional: nur im Dev-Server sichtbar
keepDateInUrl: true # optional: Datum aus dem Dateinamen in der URL behalten
heroImage: './bild.jpg' # optional
---

import Karte from '../../components/Karte.astro';
import Hinweis from '../../components/Hinweis.astro';

Text mit <Karte name="Sol Ring" /> als Link zu Scryfall.

<Hinweis titel="Gelernt">Ein hervorgehobener Kasten.</Hinweis>
```

Komponenten funktionieren nur in `.mdx`-Dateien. Eigene Komponenten kommen nach
`src/components/`.

Interne Links in Beiträgen am besten relativ schreiben (`../anderer-beitrag/`), damit sie auch
unter dem Unterpfad von GitHub Pages stimmen.

Titel und Beschreibung der Seite stehen in `src/consts.ts`.

## Suche

Die Suche auf der Blog-Seite nutzt [Pagefind](https://pagefind.app). Der Volltext-Index entsteht
erst bei `npm run build`; zum Testen also `npm run build && npm run preview`. Im Dev-Server
filtert das Suchfeld ersatzweise nur nach Titel und Beschreibung.

## GitHub Pages

1. Repository auf GitHub anlegen und nach `main` pushen.
2. Im Repository unter **Settings → Pages → Source** „GitHub Actions“ auswählen.

Der Workflow `.github/workflows/deploy.yml` baut und veröffentlicht bei jedem Push auf `main`.
Adresse und Unterpfad (`/<repo>/`) ermittelt er selbst.

## Docker

```sh
docker compose up --build   # http://localhost:8080
```

Oder ohne Compose:

```sh
docker build -t mtg-blog --build-arg SITE_URL=https://blog.example.com .
docker run -p 8080:80 mtg-blog
```

`SITE_URL` ist die öffentliche Adresse (für Sitemap, RSS und Canonical-Links). `BASE_PATH` ist
nur nötig, wenn der Blog in einem Unterpfad liegt.
