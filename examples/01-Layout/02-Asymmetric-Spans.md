# Cardistry Layout — Asymmetric Grid and Spans

Demonstrates column spans, row spans, and deliberate asymmetric placement.

````cardistry
---
layout:
  parts:
    - rows: 3
      columns: 4
      minRowHeight: 125px
      cells:
        - { card: feature, row: 1, column: 1, columnSpan: 2, rowSpan: 2 }
        - { card: snapshot, row: 1, column: 3, columnSpan: 2 }
        - { card: focus, row: 2, column: 3 }
        - { card: risks, row: 2, column: 4 }
        - { card: activity, row: 3, column: 1, columnSpan: 3 }
        - { card: owner, row: 3, column: 4 }
appearance:
  gap: 12px
  tileStyle: strict
  minCardHeight: 125px
  maxCardHeight: 420px
  cardPadding: 16px
content:
  headingLevel: 2
---
## Feature <!-- cardistry:id=feature -->
# One card, four grid cells

This feature card spans **two columns and two rows**, creating a dominant visual area.

## Snapshot <!-- cardistry:id=snapshot -->
**6** active projects · **18** open tasks

## Focus <!-- cardistry:id=focus -->
Release planning

## Risks <!-- cardistry:id=risks -->
- Dependency review
- Pending approval

## Activity <!-- cardistry:id=activity -->
A wide card spanning three columns. Use it for a summary, a table, a timeline, or other content that benefits from horizontal space.

## Owner <!-- cardistry:id=owner -->
**Team Alpha**
````
