# Revendo × Pier Protect — Prospect Pitch Deck

Bespoke 12-slide partnership deck for **Revendo** (sample prospect), built on the
**Pier Protect** brand system extracted from the company reference deck.

## Files
- `deck.html` — source of truth (all 12 slides, hand-authored HTML/CSS, Pier brand system)
- `render.js` — Puppeteer renderer → per-slide PNGs + combined PDF
- `out/Revendo_PierProtect_Deck_v01.pdf` — **presentation-ready deliverable** (16:9, 12 pages)
- `out/slideNN.png` — per-slide renders (2× for QC)
- `assets/` — Pier Protect (navy/white) + Pier Insurance logos, cover photo, Albert Sans font

## Rebuild
```bash
cd decks/revendo && node render.js
```
Edit any copy directly in `deck.html` and re-run — useful for clearing the
bracketed `[placeholders]` once the internal flags are resolved.

## Brand system (from reference deck)
- Navy `#11144D` primary · ink `#231F20` · grey `#6E7180` · amber `#FFAE00` accent
- Albert Sans (display + body) — the reference deck's own typeface
- Navy section punctuation on slides 1 / 4 / 7 / 10 / 12; white content slides between

## Content source
Slide-by-slide content + action titles from `Revendo_deck_content_v01_OM_C2.docx`.
Internal `Note`/`Flag` callouts in that doc were kept **off** the slides and are
surfaced as bracketed placeholders or left for the team to resolve.
