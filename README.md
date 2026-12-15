# Peribaca Sky: The Gusty Morning

SENG 440 TMMi Learning Material Project, CO4
Eylül Turunç, Serra Selci

A browser-based TMMi Level 2 assessment game (units K1, K2, K3). Nothing to install: open `index.html` in any browser.

## Files

- `index.html`: the app (screens, gauge, scoring). You normally don't need to edit it.
- `content.js`: all learner-facing text, expert ratings and TMMi references. Fill in every `TODO` here.

## Editing content

1. Open `content.js` in any text editor (VS Code is fine).
2. Replace every `TODO` text. Keep the quotes and commas around each value.
3. Set `expert` (`"F"`, `"P"` or `"N"`) and `keyEvidence` for every task. The current values are placeholders.
4. Save and refresh `index.html` in the browser. Text that still contains `TODO` is highlighted in yellow.

If the page goes blank after an edit, a quote or comma is usually missing. Press F12 and check the Console for the line number.

## Publishing (GitHub Pages)

1. Create a public GitHub repository and upload `index.html`, `content.js` and this README.
2. Settings > Pages > Branch: `main`, folder `/ (root)` > Save.
3. After a minute the material is live at `https://<username>.github.io/<repository>/`.

## Flow

Start screen > Morning 1 (K1, 2 ratings) > Morning 2 (K2, 3 ratings) > Morning 3 (K3, 4 ratings) > Morning briefing (pilot interview and the rating chain) > Transfer task (ski-lift mini-case) > Assessment report (printable).

Gauge rule: a correct rating lowers the risk, an overrating raises it a lot, an underrating raises it a little, and not tagging the key evidence adds a small penalty.
