# Cardistry Appearance — Mixed Styling Gallery

One layout demonstrating different content treatments against a shared visual baseline. Global settings establish the card appearance for the entire block. The current v0.1.0 schema does not expose per-card surface overrides, so this gallery does not pretend that each card has a separate background, border or radius.

````cardistry
---
layout:
  parts:
    - rows: 3
      columns: 3
      minRowHeight: 155px
      cells:
        - { card: minimal, row: 1, column: 1 }
        - { card: elevated, row: 1, column: 2 }
        - { card: accent, row: 1, column: 3 }
        - { card: typography, row: 2, column: 1 }
        - { card: compact, row: 2, column: 2 }
        - { card: noheading, row: 2, column: 3 }
        - { card: outlined, row: 3, column: 1 }
        - { card: spacious, row: 3, column: 2 }
        - { card: darkaccent, row: 3, column: 3 }
appearance:
  gap: 14px
  tileStyle: strict
  minCardHeight: 155px
  maxCardHeight: 330px
  cardPadding: 16px
  cardBackground: var(--background-secondary)
  radius: 12px
  cardBorder: true
  borderColor: var(--background-modifier-border)
  borderWidth: 1px
  headingDivider: true
  headingColor: false
  headingSize: 1.1em
  contentSize: 1em
  hoverHighlight: true
  hoverLift: true
  hoverShadow: true
  hoverGlow: false
  showHeadings: true
content:
  headingLevel: 2
---
## Minimal <!-- cardistry:id=minimal -->
A restrained surface with a short paragraph and subtle visual hierarchy.

## Elevated <!-- cardistry:id=elevated -->
**Depth through interaction**

Hover lift and shadow are enabled globally for this block.

## Accent <!-- cardistry:id=accent -->
Use Obsidian's accent color in content to make a callout stand out.

> A highlighted thought or important reminder.

## Typography <!-- cardistry:id=typography -->
# A bold statement

Use Markdown headings, **strong emphasis**, and *italic text* to create contrast inside the card.

## Compact <!-- cardistry:id=compact -->
- Small list
- Clear labels
- Short content

## Content-led card <!-- cardistry:id=noheading -->
This card uses a short title and minimal content to demonstrate a quieter content treatment. Cardistry v0.1.0 applies heading visibility at the block level, not independently per card.

## Outlined <!-- cardistry:id=outlined -->
A border-led appearance using the configured border color, width and radius.

## Spacious <!-- cardistry:id=spacious -->
A larger-feeling card can be created with increased global card padding and grid gap. This block uses a shared baseline so the cards remain consistent.

## Theme-aware accent <!-- cardistry:id=darkaccent -->
Cardistry uses Obsidian theme variables for the card surface and borders, so the same configuration adapts to light and dark themes.
````

## Optional appearance variants

To preview alternative global presets, duplicate the block and change only its `appearance` mapping:

- **Flat:** `cardBorder: false`, `hoverLift: false`, `hoverShadow: false`, `hoverGlow: false`.
- **Soft:** `radius: 16px`, `cardBorder: false`, `hoverShadow: true`.
- **Outlined:** `cardBorder: true`, `borderWidth: 2px`, `hoverLift: false`.
- **Dense:** `gap: 6px`, `cardPadding: 8px`, `headingSize: 1em`, `contentSize: 0.9em`.
- **Accent headings:** `headingColor: true`, `headingColorValue: var(--text-accent)`.
