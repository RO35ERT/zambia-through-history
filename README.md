# Zambia Through History

An independently researched, static-first digital historical archive documenting the peoples, kingdoms, societies, struggles, institutions, geography, culture, and heritage landscapes of Zambia—from Early Pleistocene archaeology to **31 December 2025** (First Edition cut-off).

## First Edition Archive Inventory

- **6 Historical Periods & 56 Monograph Chapters** — spanning deep prehistory, physical geography (the Muchinga and Zambezi escarpments, Mafinga Hills, four major river basins, and lakes), pre-colonial states and decentralised societies, colonial rule and labour movements, the independence struggle, post-independence nation-building (broadcasting/ZNBC, the Kwacha, land tenure, refugees, flagship utilities), and the Third Republic through 31 December 2025.
- **72 Communities & 46 Traditional Ceremonies** — profiles across Zambia's 72 recognised communities, interactive migration maps, centralised/decentralised governance overviews, and 46 documented traditional ceremonies across all ten provinces.
- **8 Governments & Cabinets + 16 Elections & Referenda** — successive administrations from 24 October 1964 through 31 December 2025, with cabinet charts, portraits, portfolio histories, and electoral records.
- **45 Major Events** — chronological benchmarks from Ingombe Ilede and the Lochner Concession through World War II, Independence, the Barotseland Agreement, Lumpa, the Hell Run, Kwacha decimalization, the 1987 ZNBC Act, 1988 Seoul Olympics, 1991 multiparty democracy, the Christian Nation declaration, Privatization & ZCCM, the 2001 Oasis Forum, HIPC, AFCON 2012, and the 2020–2024 debt restructuring and El Niño drought.
- **126 Historical Figures** — every President, all 14 Vice-Presidents, all Second Republic Prime Ministers, all 6 Speakers of the National Assembly, all 5 Paramountcies, and pioneers across women's leadership, law, diplomacy, science, academia, broadcasting, music, theatre, comedy, literature, and sport.
- **191 Mapped Heritage Pins** — interactive Leaflet maps covering **88 historical places** (all 10 provincial capitals, natural landmarks, and 15 industrial/mining sites), **46 traditional ceremonies**, and **57 Paramount & Senior Chief royal establishments**.
- **27 Rights-Cleared Archival Plates** — curated visual gallery and virtual museum exhibitions with provenance and licensing attribution.

## Key Features

- **Static-First Architecture:** Built with Next.js (`output: "export"` in production), TypeScript, Tailwind CSS, and Markdown (`gray-matter` + `remark`), compiling into pure static files in `out/` with no database or backend server required.
- **Slow-2G & Offline Resilience:** Compressed WebP archival imagery, zero-JS progressive-enhancement mobile navigation (`<details>`), 2G/Save-Data map tile deferral, and Service Worker caching for offline reading.
- **Interactive Maps & Search:** Category-filtered Leaflet maps for places, traditional ceremonies, and royal establishments, step-by-step community migration maps, and static-index client-side search (`/search-index.json`).
- **Evidentiary Transparency:** Every record separates documented evidence, oral traditions, and disputed interpretations, with clickable external verification links and source citations.

## Getting Started

```bash
npm install
npm run dev       # Start local development server
npm run lint      # Run ESLint
npm run build     # Export the full static site to ./out
```

## Repository Structure

```text
app/                # Next.js App Router pages, layouts, search & offline manifests
components/         # Shared archival UI, navigation, search, cabinet & Leaflet map components
content/            # Markdown + YAML frontmatter records (periods, chapters, communities, ceremonies,
                    # governments, elections, major events, historical figures, historical places)
documentation/      # Product specification, editorial policy, publication policy & methodology
lib/                # Content loaders, types, archive plates, ceremony coordinates & royal registry
public/             # Static assets, WebP archival plates, manifest & Service Worker
research/           # Working research notes (private notes excluded via .gitignore)
```

## Editorial & Review Policy

This archive is strictly educational and non-partisan—not a breaking-news feed or open-edit wiki. Coverage for the First Edition concludes on **31 December 2025**. Records carry a **`Draft: unverified`** stamp until formally reviewed by external historians, archaeologists, archivists, and community knowledge custodians. See `documentation/editorial-policy.md`, `documentation/research-methodology.md`, and `documentation/product-specification.md` for full guidelines.
