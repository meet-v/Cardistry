# Cardistry Layout — Editorial Composition

Demonstrates multiple independent layout parts stacked vertically, with different grid dimensions and a featured card.

````cardistry
---
layout:
  parts:
    - rows: 1
      columns: 3
      minRowHeight: 220px
      cells:
        - { card: lead, row: 1, column: 1, columnSpan: 2 }
        - { card: sidebar, row: 1, column: 3 }
    - rows: 1
      columns: 3
      minRowHeight: 145px
      cells:
        - { card: topic1, row: 1, column: 1 }
        - { card: topic2, row: 1, column: 2 }
        - { card: topic3, row: 1, column: 3 }
appearance:
  gap: 14px
  tileStyle: strict
  minCardHeight: 140px
  maxCardHeight: 420px
  cardPadding: 18px
content:
  headingLevel: 2
---
## Featured story <!-- cardistry:id=lead -->
# Design a workspace that supports deep work

A featured card can occupy a larger share of the grid. Use it for an introduction, an important note, or a key visual.

## Editor's note <!-- cardistry:id=sidebar -->
**The principle**

Make important information visually prominent without making every card compete for attention.

## Focus <!-- cardistry:id=topic1 -->
**Clarity**

Give each card one job.

## Structure <!-- cardistry:id=topic2 -->
**Consistency**

Use predictable spacing and alignment.

## Flexibility <!-- cardistry:id=topic3 -->
**Composition**

Combine different spans and grid parts.
````
