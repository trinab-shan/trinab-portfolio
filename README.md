# Trinab Shan S — Portfolio Workspace (Phase 1 Foundation)

Portfolio workspace for staging personal, achievement, typography, and project assets. Phase 1 now provides a Next.js 16 App Router foundation; the homepage remains a temporary foundation screen pending approval for Phase 2.

---

## Directory Structure

```text
trinab-portfolio/
├── public/
│   ├── fonts/
│   │   ├── anton/               # Oversized moving name marquee & section numerals
│   │   ├── beau-rivage/         # Personal signature only (2% restraint rule)
│   │   ├── cormorant-garamond/  # Editorial headings & italic typography
│   │   ├── manrope/             # Main interface, navigation & body text
│   │   └── jetbrains-mono/      # Code, technical labels & API information
│   ├── portrait/                # Transparent cutout portrait (trinab-cutout.png)
│   ├── resume/                  # Finalized resume PDF (Trinab-Shan-Resume.pdf)
│   ├── certificates/            # Genuine achievement & hackathon certificates
│   └── projects/
│       ├── 01-nexera/           # Project 01 — NEXERA.ai
│       ├── 02-open-locker/      # Project 02 — Open Locker
│       ├── 03-ift-platform/     # Project 03 — Institute of Film Technology (IFT)
│       ├── 04-baghewala-twin/   # Project 04 — Baghewala Field Digital Twin
│       ├── 05-open-plate/       # Project 05 — Open Plate
│       └── 06-certiwipe/        # Project 06 — CertiWipe
├── ASSET_STATUS.md              # Live inventory & status tracker for all assets
├── README.md                    # This workspace guide
└── .gitignore                   # Standard Next.js exclusions (preserves public/)
```

---

## Asset Naming Conventions

- **Images:** Prefer `.webp` for screenshots, covers, and diagrams (e.g., `cover.webp`, `architecture.webp`, `dashboard-ui.webp`, `technical-evidence.webp`, `demo-thumbnail.webp`).
- **Portrait:** `public/portrait/trinab-cutout.png` (transparent PNG, chest-up, 1200×1500 px or higher).
- **Resume:** `public/resume/Trinab-Shan-Resume.pdf`.
- **Fonts:** Place `.ttf` or `.woff2` files directly inside their respective `public/fonts/<family>/` folder.
- **Certificates:** Use clear lowercase kebab-case filenames inside `public/certificates/`.

---

## Phase 0 Completion Requirements (Historical Checklist)

1. **Workspace & Directories:** All 14 `public/` leaf directories created with `.gitkeep` files.
2. **Documentation:** `ASSET_STATUS.md`, `README.md`, and `.gitignore` in place.
3. **Manual Asset Collection:**
   - **Phase 1 fonts:** All 5 font families are now staged and configured; see `ASSET_STATUS.md` for exact paths.
   - **Recommended / Add Anytime:** Add portrait, resume PDF, certificates, and project screenshots/diagrams.
4. **Verification:** The recursive `public/` inventory was completed for Phase 1 and recorded in `ASSET_STATUS.md`.

---

## Phase 1 Foundation

- Start locally with `npm run dev`; run `npm run typecheck`, `npm run lint`, and `npm run build` for validation.
- The five local font families are loaded from their verified files in `public/fonts/`.
- Profile, project, and achievement source data live under `src/data/`.
- The portrait and resume files now use their canonical filenames; remaining asset review notes are in `ASSET_STATUS.md`.
- The homepage currently includes the Phase 2 editorial navbar and kinetic portrait hero. The `#projects`, `#achievements`, and `#about` links are reserved for later sections and intentionally do not navigate to placeholder pages.

## Phase 2 Screenshots

- Desktop: `artifacts/phase2/desktop.png`
- Tablet: `artifacts/phase2/tablet.png`
- Mobile: `artifacts/phase2/mobile.png`
