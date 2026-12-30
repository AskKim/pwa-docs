# `@askkim/pwa-docs`

Generic offline-PWA in-app help documentation modal viewer shell for React/TypeScript PWAs.

- **Version:** `0.1.0-alpha.1` (Alpha V1)
- **Module ID:** `pwa-docs`
- **Default status:** `hidden`
- **License:** `AGPL-3.0-or-later` (dual-licensed with `Apache-2.0`; see `NOTICE`)
- **Source files:** 1 file under `src/plugin/`

## Notes

- Contains the reusable help modal viewer shell extracted from `A3-5`.
- Companion content pack for livestock/pedigree workflows and species guides lives in `@askkim/pedigree-docs`.
- Parameterize the guide sections, app title, and footer links when wiring into non-pedigree PWAs.

## Build & Verify

```bash
npm install
npm run verify
npm pack
```
