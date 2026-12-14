# Cardistry

Cardistry renders Markdown content as configurable, read-only card layouts in Obsidian. Each `cardistry` fenced block can define its own grid and override visual defaults configured in **Settings → Cardistry**.

![Plugin Demo](./examples/demo.gif)]]

## Features

- Independent grid parts with configurable row/column counts.
- If no layout is supplied in the note or settings, cards flow automatically into a three-column grid.
- Explicit cell placement, row spans and column spans.
- Global appearance defaults with note-level overrides.
- Markdown-rendered card content, including lists, tables, links, embeds, images, callouts and code blocks.
- Nested Obsidian code-block processors may run inside card content when their plugins support the standard Markdown rendering pipeline (for example, Dataview).
- Theme-aware CSS using Obsidian variables.
- Read-only output; Cardistry never changes the source note.
- Print styles intended to make Obsidian's export output more useful.

## Note syntax

A block contains an optional YAML header followed by card content. The header is delimited by `---`. Each card begins with a heading at the configured `content.headingLevel` (default H2). Give each heading a stable ID using an HTML comment so layout references remain stable when the visible title changes.

```cardistry
---
layout:
  parts:
    - rows: 1
      columns: 2
      cells:
        - { card: overview, row: 1, column: 1 }
        - { card: details, row: 1, column: 2 }
appearance:
  gap: 12px
  radius: 8px
  showHeadings: true
content:
  headingLevel: 2
---
## Overview <!-- cardistry:id=overview -->
Markdown content goes here.

## Details <!-- cardistry:id=details -->
All types of markdown content supported (as long as you can fit it in the card).
```

### Layout schema

- `parts`: ordered independent grid regions stacked vertically.
- `rows`, `columns`: grid dimensions for a part.
- `cells`: cards placed in the part.
- `card`: ID from a card heading.
- `row`, `column`: one-based starting position.
- `rowSpan`, `columnSpan`: optional grid spans (default 1).
- `minRowHeight`: optional CSS length for the part's row tracks.

A card ID can only be placed once. Every cell must fit inside its part's grid. Cards omitted from the layout are not rendered and are reported as unplaced.

### Content rules

- The first heading at the configured level starts a card.
- A heading at that same level starts the next card. Though, without ID mapping, it will not be rendered.
- Deeper headings belong to the current card's Markdown content.
- `<!-- cardistry:id=some-id -->` defines a stable ID. Without it, Cardistry derives an ID from the heading text.
- Content before the first card heading is ignored.
- Markdown is rendered by Obsidian's `MarkdownRenderer` with the note's source path, so relative embeds and links resolve in the note context.

### Appearance overrides

All appearance options can be set globally in plugin settings and overridden in the block's `appearance` object:

`gap`, `cardPadding`, `cardBackground`, `radius`, `headingDivider`, `headingColor`, `headingColorValue`, `cardBorder`, `borderColor`, `borderWidth`, `hoverHighlight`, `hoverLift`, `hoverShadow`, `hoverGlow`, `hoverGlowColor`, `headingSize`, `contentSize`, `tileStyle`, `minCardHeight`, `maxCardHeight`, `horizontalOverflow`, `verticalOverflow`, `showHeadings`.

`tileStyle` supports `strict` and `content`. Strict tiles align row tracks; content-boxed tiles allow content to influence row height.

## Rendering and export

Cardistry uses Obsidian's Markdown code-block processor and `MarkdownRenderer`. It does not execute arbitrary JavaScript or evaluate HTML strings. Markdown and normal inline HTML are passed through Obsidian's renderer; script execution is not supported. Code-block features supplied by other plugins depend on those plugins' processors and execution policies.

The CSS includes print-oriented rules. Obsidian's export path may render registered code-block processors, but exact PDF/HTML export behaviour depends on the Obsidian version and export route. Validate the specific export workflow before relying on it for publication. Cards with scroll overflow are expanded for print where possible. May break layout on export.

## Development

```bash
npm install
npm run check
npm run build
```

Copy `manifest.json`, generated `main.js`, and `styles.css` to `.obsidian/plugins/cardistry/`.

## Compatibility and limitations

- The plugin is designed to work on desktop and mobile and does not use Node.js or Electron APIs.
- Layout cells are explicit and deterministic; there is no drag-and-drop editor.
- The first release supports strict and content-boxed grid tracks.
- Third-party dynamic content may have its own sizing, refresh and export limitations.
- Export support is experimental only.

## Known Issues

- `tileStyle`:`content` is not working. Ideally, cards should be boxed to content when this setting is on.

## Roadmap

- Add masonry-style tile layout support.
- Support auto-switch to mobile layout for Mobile App view.
- Clickable card (internal hyperlink configuration support - navigate to any note inside the vault)
- Card-level styling configuration.

## Support

If you find issues or have feature requests, open an issue in the repository.

## License

Apache License 2.0

Licensed under the Apache License, Version 2.0 (the “License”); may not use this file except in compliance with the License.

## NOTICE

Cardistry
Copyright (c) 2026 MEET VEKARIA

Required attribution:
- "Cardistry" by [MEET VEKARIA](https://github.com/meet-v/).
- Please retain this NOTICE file in redistributions, and display attribution in documentation or “About/credits” screens where third‑party notices normally appear.

Additional notices:
- Portions may include third‑party components; see their respective licenses in the distribution (if any).
- The contents of this NOTICE file are for informational purposes only and do not modify the License.

## CREDITS

Created with ❤️ [**Meet Vekaria**](https://github.com/meet-v/).

If you found this useful, I invite you to:

Buy Me a Coffee:
"https://buymeacoffee.com/meet.v",

Be a GitHub Sponsor:
"https://github.com/sponsors/meet-v"