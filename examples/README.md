# Cardistry Showcase Configurations

A set of sample notes demonstrating the currently implemented Cardistry v0.1.0 configuration schema.

## Included demos

- `01-Layout/01-Classic-Grid.md` — explicit rows and columns with equal-sized cells.
- `01-Layout/02-Asymmetric-Spans.md` — row spans, column spans and asymmetric placement.
- `01-Layout/03-Row-Height.md` — per-part minimum row height.
- `01-Layout/04-Card-Height-and-Overflow.md` — minimum/maximum card height and overflow behaviour.
- `01-Layout/05-Editorial-Multi-Part.md` — multiple independent grid parts.
- `02-Appearance/01-Mixed-Appearance-Styles.md` — one gallery showing global appearance options and theme-aware styling.
- `03-Dashboard/01-Home-Dashboard.md` — quote, sample statistics, today's tasks, progress and quick links.
- `04-Moodboard/01-Visual-Moodboard.md` — external image embeds using Unsplash image URLs.
- `05-Comparison/01-Product-Comparison.md` — three-column product comparison and summary.

## Import

Copy the folders into your Obsidian vault. Open each note in Reading view to see the rendered Cardistry block.

## Current implementation constraints reflected here

- Masonry is excluded.
- `tileStyle: content` is excluded; examples use `tileStyle: strict`.
- No drag-and-drop interactions are assumed.
- The current schema supports `rows`, `columns`, `minRowHeight`, `row`, `column`, `rowSpan`, `columnSpan`, `minCardHeight`, `maxCardHeight`, overflow and the documented appearance settings.
- Layout dimensions and placements are explicit. No responsive breakpoint configuration is assumed.
- Dashboard metrics and progress values are static illustrative content, not live calculations.
- Moodboard images are externally hosted; the vault does not contain copies of those images.

## Notes

Each card heading uses a stable `<!-- cardistry:id=... -->` identifier so that layout references do not depend on title text. The outer `cardistry` fence uses four backticks so that inner Markdown code fences can be included safely.
