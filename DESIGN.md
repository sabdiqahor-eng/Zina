# Design — Soʻzdon

World: the squared school exercise book (katak daftar). The page is the paper; the learner writes in blue ballpoint, the teacher marks in red, the cover is green cardboard.

## Tokens (site/assets/css/daftar.css)

| Token | Value | Role |
|---|---|---|
| `--paper` | `#fbfcfd` | page ground (cool white, never cream) |
| `--grid` / `--grid-strong` | `#d3e2f2` / `#9fbde2` | 22 px squares; cell borders, dividers |
| `--margin` | `#e5868a` | the red margin line |
| `--ink` | `#1f3a93` | everything the learner writes; primary buttons, links |
| `--red` | `#c4262c` | teacher's pen: grades, mistakes, step numbers |
| `--graphite` / `--muted` | `#22252b` / `#4d5462` | printed text |
| `--cover` / `--cover-deep` | `#1d6a56` / `#155443` | back cover band, header label border |

Type: Golos Text (print, 400–800) and Marck Script (handwriting: headings, Uzbek words, grades, margin notes). Loaded from Google Fonts.

## Components
- Cover label (logo): bordered card like the label on a notebook cover.
- Grid cells (`.cells .c`): one square per letter, `--cs` sets the size. States: `cur` (blinking ink underline), `ok` (letter written), `bad` (red border + red slash), `fixed` (punctuation).
- Grade (`.mark`): a red digit and ring, drawn stroke by stroke (`SZ.drawMark`), Uzbek 5-point scale.
- Contents (`.toc`): numbered rows with dotted leaders, like a book's table of contents.
- Diary (`.diary`): a ruled two-column table, values in handwriting.

## Motion
- One page-load moment: the headline is written left to right, then the lead text, the exercise and the actions follow.
- 3D pen (three.js r160 from jsDelivr, `site/assets/js/pen3d.js`) follows the active cell, wiggles on a wrong key and lifts away on the last letter. Decoration only; without WebGL nothing is lost.
- "Bitta soʻz, toʻrt qadam" is pinned and scrubbed with GSAP ScrollTrigger on screens ≥900×640.
- `prefers-reduced-motion: reduce` removes the entrance, the scrub, the pen motion and the blink.
