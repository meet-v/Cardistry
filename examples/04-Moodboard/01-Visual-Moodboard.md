# Visual Moodboard

An image-led gallery using externally hosted Unsplash images. These are ordinary Markdown image embeds; they are not generated or stored locally. Internet access is required to load them.

````cardistry
---
layout:
  parts:
    - rows: 3
      columns: 3
      minRowHeight: 190px
      cells:
        - { card: hero, row: 1, column: 1, columnSpan: 2 }
        - { card: palette, row: 1, column: 3 }
        - { card: architecture, row: 2, column: 1 }
        - { card: nature, row: 2, column: 2 }
        - { card: workspace, row: 2, column: 3 }
        - { card: texture, row: 3, column: 1 }
        - { card: typography, row: 3, column: 2 }
        - { card: details, row: 3, column: 3 }
appearance:
  gap: 12px
  tileStyle: strict
  minCardHeight: 190px
  maxCardHeight: 380px
  cardPadding: 12px
  radius: 12px
  showHeadings: true
  cardBackground: var(--background-secondary)
content:
  headingLevel: 2
---
## Atmosphere <!-- cardistry:id=hero -->
![Minimal warm modern interior](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=85)

*Warm minimalism · Natural light · Quiet forms*

## Palette <!-- cardistry:id=palette -->
![Neutral color palette and material samples](https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700&auto=format&fit=crop&q=85)

**Palette direction**

- Sand
- Warm white
- Charcoal
- Muted olive

## Architecture <!-- cardistry:id=architecture -->
![Modern architectural lines](https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=700&auto=format&fit=crop&q=85)

*Geometry and negative space*

## Nature <!-- cardistry:id=nature -->
![Mountain landscape](https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700&auto=format&fit=crop&q=85)

*Calm, depth and natural contrast*

## Workspace <!-- cardistry:id=workspace -->
![Minimal creative workspace](https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700&auto=format&fit=crop&q=85)

*Functional, uncluttered workspace*

## Texture <!-- cardistry:id=texture -->
![Natural stone texture](https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=700&auto=format&fit=crop&q=85)

*Material and texture study*

## Typography <!-- cardistry:id=typography -->
![Editorial desk with books and paper](https://images.unsplash.com/photo-1455390582262-044c615f5d0e?w=700&auto=format&fit=crop&q=85)

*Editorial inspiration*

## Details <!-- cardistry:id=details -->
![Close-up of interior design details](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&auto=format&fit=crop&q=85)

*Small details create the whole experience*
````

If an image host changes or blocks hotlinking, replace the URL with another direct image URL. Obsidian's normal external-image loading rules apply.
