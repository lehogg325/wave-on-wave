# Ansible Spectrum Explorer

An interactive visualization of U.S. radio frequency allocations (9 kHz – 300 GHz), published by the **Foundation for American Innovation**. Built with React 19 + TypeScript + Vite, deployed on Vercel.

## What it does

- Renders all FCC frequency allocations on a logarithmic scale, organized by decade (VLF → EHF)
- Color-coded by ITU service type (Fixed, Mobile, Amateur, Satellite, etc.)
- Filter by service type, federal/non-federal status, or free-text search (fuzzy, via Fuse.js)
- Click any band to open a detail panel with description, allocation list, and regulatory citations linked to eCFR
- Selected band syncs to the URL (`?band=<id>`) for deep linking and sharing

## Data source

FCC Table of Frequency Allocations, April 2026 — `src/data/spectrum.json`

The source document (`fcctable.docx`) and the generation scripts (`generate_spectrum.py`, `generate_spectrum_v2.py`) live at the project root. Run either script to regenerate `spectrum.json` from the FCC table.

## Getting started

```bash
npm install
npm run dev        # starts dev server at http://localhost:5173
npm run build      # TypeScript compile + Vite bundle → dist/
npm run lint       # ESLint
```

## Updating spectrum data

1. Replace `fcctable.docx` with a new FCC table export
2. Run `python generate_spectrum_v2.py` — outputs `src/data/spectrum.json`
3. Set `"verified": false` on any bands that need editorial review
4. Use review mode (see below) to track verification progress

## Review mode

Append `?review=true` to the dev URL:

```
http://localhost:5173/?review=true
```

- Unverified bands show an amber dot on the chart
- The detail panel shows an `[UNVERIFIED]` banner for unverified bands
- A fixed counter shows `N / total verified` in the bottom-left corner

Review mode is **dev-only** — it is stripped from production builds.

## Deployment

Pushes to `main` deploy automatically to Vercel. Pull requests get preview deployments at `pr-<N>.spectrum.thefai.org`.
