# Cardistry Layout — Card Height and Overflow

Demonstrates the global minimum and maximum card height controls, plus independent horizontal and vertical overflow settings.

````cardistry
---
layout:
  parts:
    - rows: 1
      columns: 3
      minRowHeight: 180px
      cells:
        - { card: minimum, row: 1, column: 1 }
        - { card: capped, row: 1, column: 2 }
        - { card: wide, row: 1, column: 3 }
appearance:
  gap: 12px
  tileStyle: strict
  minCardHeight: 180px
  maxCardHeight: 240px
  verticalOverflow: auto
  horizontalOverflow: auto
  cardPadding: 14px
content:
  headingLevel: 2
---
## Minimum height <!-- cardistry:id=minimum -->
This card contains very little content. The configured minimum card height keeps it from collapsing below the chosen baseline.

## Maximum height <!-- cardistry:id=capped -->
This card intentionally contains more content than the configured maximum height.

1. First item
2. Second item
3. Third item
4. Fourth item
5. Fifth item
6. Sixth item
7. Seventh item
8. Eighth item

Vertical overflow is set to `auto` so excess content can be scrolled within the card.

## Horizontal overflow <!-- cardistry:id=wide -->
A deliberately wide table to demonstrate horizontal overflow.

| Quarter | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Revenue | 12 | 15 | 14 | 18 | 19 | 21 | 22 | 24 | 23 | 26 | 28 | 30 |
````
