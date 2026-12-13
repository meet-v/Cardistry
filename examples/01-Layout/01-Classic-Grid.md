# Cardistry Layout — Classic Grid

Demonstrates equal-width cards, explicit columns, multiple rows, and consistent row sizing.

````cardistry
---
layout:
  parts:
    - rows: 2
      columns: 3
      minRowHeight: 170px
      cells:
        - { card: overview, row: 1, column: 1 }
        - { card: metrics, row: 1, column: 2 }
        - { card: priorities, row: 1, column: 3 }
        - { card: notes, row: 2, column: 1 }
        - { card: resources, row: 2, column: 2 }
        - { card: status, row: 2, column: 3 }
appearance:
  gap: 12px
  tileStyle: strict
  minCardHeight: 150px
  maxCardHeight: 260px
  cardPadding: 16px
  showHeadings: true
content:
  headingLevel: 2
---
## Overview <!-- cardistry:id=overview -->
A standard **three-column grid**. Each card occupies one cell.

## Metrics <!-- cardistry:id=metrics -->
| Metric | Value |
|---|---:|
| Projects | 6 |
| Open tasks | 18 |
| Completed | 42 |

## Priorities <!-- cardistry:id=priorities -->
- Finish the release notes
- Review the roadmap
- Close pending feedback

## Notes <!-- cardistry:id=notes -->
A card can contain paragraphs, emphasis, links and ordinary Markdown.

## Resources <!-- cardistry:id=resources -->
- [Obsidian Help](https://help.obsidian.md/)
- [Plugin API](https://docs.obsidian.md/)

## Status <!-- cardistry:id=status -->
**On track**

The current milestone is progressing as planned.
````
