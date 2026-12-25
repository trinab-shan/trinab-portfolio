# ASSET_STATUS.md — Trinab Shan S Portfolio

**Phase:** Phase 0 — Workspace & Asset Preparation  
**Root:** `trinab-portfolio/`  
**Status Legend:** `NOT COLLECTED` | `COLLECTED` | `VERIFIED` | `MISSING` | `OPTIONAL`

---

## A. Personal Assets

### 1. Core Personal Files

| Asset Name | Expected Filename | Expected Directory | Status | Notes |
|---|---|---|---|---|
| Professional Portrait (Cutout) | `trinab-cutout.png` | `public/portrait/` | NOT COLLECTED | Transparent PNG, chest-up, recommended 1200x1500 px or higher |
| Finalized Resume PDF | `Trinab-Shan-Resume.pdf` | `public/resume/` | NOT COLLECTED | Direct static download |

### 2. Typography Assets (5 Font Families)

| Font Family | Purpose | Expected Filename(s) | Expected Directory | Status | Notes |
|---|---|---|---|---|---|
| Anton | Oversized moving name marquee & section numerals (01–06) | `Anton-Regular.ttf` (or `.woff2`) | `public/fonts/anton/` | NOT COLLECTED | Required for Phase 1 `next/font/local` |
| Beau Rivage | Personal gold-foil signature only (2% restraint rule) | `BeauRivage-Regular.ttf` (or `.woff2`) | `public/fonts/beau-rivage/` | NOT COLLECTED | Required for Phase 1 `next/font/local` |
| Cormorant Garamond | Editorial headings, italic contrast & domain subheadings | `CormorantGaramond-SemiBold.ttf`, `CormorantGaramond-Bold.ttf`, `CormorantGaramond-Italic.ttf` (or `.woff2`) | `public/fonts/cormorant-garamond/` | NOT COLLECTED | Required for Phase 1 `next/font/local` |
| Manrope | Main interface, navigation, body text & telemetry cards | `Manrope-Regular.ttf`, `Manrope-Medium.ttf`, `Manrope-Bold.ttf`, `Manrope-ExtraBold.ttf` (or `.woff2`) | `public/fonts/manrope/` | NOT COLLECTED | Required for Phase 1 `next/font/local` |
| JetBrains Mono | Code snippets, REST API paths & QA/coverage telemetry | `JetBrainsMono-Regular.ttf` (or `.woff2`) | `public/fonts/jetbrains-mono/` | NOT COLLECTED | Required for Phase 1 `next/font/local` |

---

## B. Achievement Assets

| Asset Name | Expected Filename | Expected Directory | Status | Notes |
|---|---|---|---|---|
| CTL Ideathon Winner | `ctl-ideathon-winner.webp` (or `.png` / `.pdf`) | `public/certificates/` | NOT COLLECTED | Genuine certificate required |
| Wadhwani Young Technocrats 3.0 Winner | `wadhwani-young-technocrats-3.webp` (or `.png` / `.pdf`) | `public/certificates/` | NOT COLLECTED | Genuine certificate required |
| StartupTN Top 100 Finalist | `startuptn-top-100.webp` (or `.png` / `.pdf`) | `public/certificates/` | NOT COLLECTED | Genuine certificate/recognition required |
| National-Level Hackathon Certificate 1 | `national-hackathon-1.webp` (or `.png` / `.pdf`) | `public/certificates/` | NOT COLLECTED | Genuine certificate required |
| National-Level Hackathon Certificate 2 | `national-hackathon-2.webp` (or `.png` / `.pdf`) | `public/certificates/` | NOT COLLECTED | Genuine certificate required |
| Other Verified Recognitions | `<award-slug>.webp` (or `.png` / `.pdf`) | `public/certificates/` | OPTIONAL | Additional verified hackathon/innovation recognitions |

---

## C. Project Assets (Locked Order 01–06)

### Project 01 — NEXERA.ai (`public/projects/01-nexera/`)

| Asset Name | Expected Filename | Expected Directory | Status | Notes |
|---|---|---|---|---|
| Project Cover Image | `cover.webp` | `public/projects/01-nexera/` | NOT COLLECTED | Primary showcase card & case study hero |
| Raw MRI Screenshots | `mri-raw.webp` | `public/projects/01-nexera/` | NOT COLLECTED | Used in interactive MRI comparison slider |
| Segmentation Mask Images | `mri-mask.webp` | `public/projects/01-nexera/` | NOT COLLECTED | Pixel-level suspected lesion segmentation |
| Grad-CAM++ Heatmaps | `gradcam-heatmap.webp` | `public/projects/01-nexera/` | NOT COLLECTED | Explainability heatmap overlay |
| 3D Brain Visualization Screenshots | `brain-3d.webp` | `public/projects/01-nexera/` | NOT COLLECTED | Interactive 3D/WebXR brain reconstruction |
| Architecture Diagrams | `architecture.webp` | `public/projects/01-nexera/` | NOT COLLECTED | Multimodal pipeline architecture |
| Demo Video / Thumbnail | `demo-thumbnail.webp` | `public/projects/01-nexera/` | OPTIONAL | If available |
| Project Documentation | `README.md` / `docs.pdf` | `public/projects/01-nexera/` | OPTIONAL | Relevant project documentation |

### Project 02 — Open Locker (`public/projects/02-open-locker/`)

| Asset Name | Expected Filename | Expected Directory | Status | Notes |
|---|---|---|---|---|
| Project Cover Image | `cover.webp` | `public/projects/02-open-locker/` | NOT COLLECTED | Primary showcase card & case study hero |
| Dashboard Screenshots | `dashboard-ui.webp` | `public/projects/02-open-locker/` | NOT COLLECTED | React 19 MUI Dashboard |
| Swagger / OpenAPI Screenshots | `swagger-api.webp` | `public/projects/02-open-locker/` | NOT COLLECTED | FastAPI OpenBao broker endpoints |
| Architecture Diagrams | `architecture.webp` | `public/projects/02-open-locker/` | NOT COLLECTED | Multi-cloud secrets routing flow |
| SDK Screenshots | `sdk-usage.webp` | `public/projects/02-open-locker/` | NOT COLLECTED | `@openlocker/sdk` typed TypeScript usage |
| Demo Video / Thumbnail | `demo-thumbnail.webp` | `public/projects/02-open-locker/` | OPTIONAL | If available |
| Project Documentation | `README.md` / `docs.pdf` | `public/projects/02-open-locker/` | OPTIONAL | Relevant project documentation |

### Project 03 — Institute of Film Technology (IFT) (`public/projects/03-ift-platform/`)

| Asset Name | Expected Filename | Expected Directory | Status | Notes |
|---|---|---|---|---|
| Project Cover Image | `cover.webp` | `public/projects/03-ift-platform/` | NOT COLLECTED | Primary showcase card & case study hero |
| Website Screenshots | `landing-ui.webp` | `public/projects/03-ift-platform/` | NOT COLLECTED | Institutional web & admissions UI |
| Security Pipeline Diagrams | `architecture.webp` | `public/projects/03-ift-platform/` | NOT COLLECTED | Turnstile -> Redis -> Zod -> Supabase -> Resend |
| Testing & Coverage Evidence | `vitest-coverage.webp` | `public/projects/03-ift-platform/` | NOT COLLECTED | 140 passing Vitest tests, 87.11% coverage |
| Demo Video / Thumbnail | `demo-thumbnail.webp` | `public/projects/03-ift-platform/` | OPTIONAL | If available |
| Project Documentation | `README.md` / `docs.pdf` | `public/projects/03-ift-platform/` | OPTIONAL | Relevant project documentation |

### Project 04 — Baghewala Field Digital Twin (`public/projects/04-baghewala-twin/`)

| Asset Name | Expected Filename | Expected Directory | Status | Notes |
|---|---|---|---|---|
| Project Cover Image | `cover.webp` | `public/projects/04-baghewala-twin/` | NOT COLLECTED | Primary showcase card & case study hero |
| Dashboard Screenshots | `dashboard-ui.webp` | `public/projects/04-baghewala-twin/` | NOT COLLECTED | Well-to-surface optimization dashboard |
| Model Output Screenshots | `model-outputs.webp` | `public/projects/04-baghewala-twin/` | NOT COLLECTED | 5-model pipeline & dynamometer CNN outputs |
| Wellbore Visualization | `wellbore-3d.webp` | `public/projects/04-baghewala-twin/` | NOT COLLECTED | Wellbore schematic / 3D telemetry view |
| Architecture Diagrams | `architecture.webp` | `public/projects/04-baghewala-twin/` | NOT COLLECTED | Coupled 5-model pipeline architecture |
| Demo Video / Thumbnail | `demo-thumbnail.webp` | `public/projects/04-baghewala-twin/` | OPTIONAL | If available |
| Project Documentation | `README.md` / `docs.pdf` | `public/projects/04-baghewala-twin/` | OPTIONAL | Relevant project documentation |

### Project 05 — Open Plate (`public/projects/05-open-plate/`)

| Asset Name | Expected Filename | Expected Directory | Status | Notes |
|---|---|---|---|---|
| Project Cover Image | `cover.webp` | `public/projects/05-open-plate/` | NOT COLLECTED | Primary showcase card & case study hero |
| Naming Interface Screenshots | `naming-ui.webp` | `public/projects/05-open-plate/` | NOT COLLECTED | React + Vite deterministic naming UI |
| API Screenshots | `api-endpoints.webp` | `public/projects/05-open-plate/` | NOT COLLECTED | Versioned `/api/v1` responses & Jest/Supertest |
| Architecture Diagrams | `architecture.webp` | `public/projects/05-open-plate/` | NOT COLLECTED | Express + better-sqlite3 + Codespaces flow |
| Demo Video / Thumbnail | `demo-thumbnail.webp` | `public/projects/05-open-plate/` | OPTIONAL | If available |
| Project Documentation | `README.md` / `docs.pdf` | `public/projects/05-open-plate/` | OPTIONAL | Relevant project documentation |

### Project 06 — CertiWipe (`public/projects/06-certiwipe/`)

| Asset Name | Expected Filename | Expected Directory | Status | Notes |
|---|---|---|---|---|
| Project Cover Image | `cover.webp` | `public/projects/06-certiwipe/` | NOT COLLECTED | Primary showcase card & case study hero |
| Desktop Application Screenshots | `electron-ui.webp` | `public/projects/06-certiwipe/` | NOT COLLECTED | Electron + Python desktop security utility |
| Sample Erasure Certificate | `sample-signed-certificate.pdf` | `public/projects/06-certiwipe/` | NOT COLLECTED | ReportLab PDF signed with Ed25519 |
| Signature Verification Evidence | `signature-verification.webp` | `public/projects/06-certiwipe/` | NOT COLLECTED | Ed25519 cryptographic audit trail proof |
| Architecture Diagrams | `architecture.webp` | `public/projects/06-certiwipe/` | NOT COLLECTED | Electron -> python-shell -> sdelete64 -> Ed25519 |
| Demo Video / Thumbnail | `demo-thumbnail.webp` | `public/projects/06-certiwipe/` | OPTIONAL | If available |
| Project Documentation | `README.md` / `docs.pdf` | `public/projects/06-certiwipe/` | OPTIONAL | Relevant project documentation |

---

## Phase 1 Inventory Notes (2026-12-16)

The recursive inventory confirms all five font families are present and configured using the exact paths listed below. The font directory names on disk include `Manrope` with a capital M; this case is preserved for case-sensitive deployment environments.

| Family | Loaded file(s) | Style/weight coverage |
|---|---|---|
| Anton | `public/fonts/anton/Anton-Regular.ttf` | Regular 400 |
| Cormorant Garamond | `public/fonts/cormorant-garamond/CormorantGaramond-VariableFont_wght.ttf`; `public/fonts/cormorant-garamond/CormorantGaramond-Italic-VariableFont_wght.ttf` | Variable 300–700, roman and italic |
| Manrope | `public/fonts/Manrope/Manrope-VariableFont_wght.ttf` | Variable 200–800 |
| Beau Rivage | `public/fonts/beau-rivage/BeauRivage-Regular.ttf` | Regular 400 |
| JetBrains Mono | `public/fonts/jetbrains-mono/JetBrainsMono-VariableFont_wght.ttf` | Variable 100–800 |

Additional discovered static files include Cormorant Garamond SemiBold, Bold, and Italic variants; Manrope Regular, Medium, Bold, and ExtraBold; and JetBrains Mono Regular plus multiple weights. No font family is missing.

### Staged path discrepancies requiring attention

- The portrait asset has been renamed to `public/portrait/trinab-cutout.png`; the profile data points to this canonical path.
- The resume asset has been renamed to `public/resume/Trinab-Shan-Resume.pdf`, matching the required public URL and profile data.
- Project folders contain `.gitkeep` files only; no project cover or preview media is present.
- Certificate files found: `1 - StartupTN Top 100 Finalist.jpg`; `2 - Winner - National Hackathon.jpg`; `3 - Winner - SIMATS.png`; `4 - Screenshot 2026-12-16 143525.png`; `5 - Winners - Innovision'26 Ideathon.jpg`; `6 - Domain Excellence - National Hackathon Hyderabad.jpg`; `7 - Google Masterclass.png`; `8 - Hack In Hills - Manali.png`; `9 - Hack Fusion.jpg`; `10 - Young Technocrats 3.0.jpg`; `11 - National Hackathon.jpg`; `12 - NeuraMorphix HackForge.jpg`; `13 - TATA.png`; and `14 - National Hackathon - Hyderabad.jpg`.
- Achievement data flags specific event/title/year details for review; the filenames alone are not treated as proof of awards or a 2x national hackathon count.
