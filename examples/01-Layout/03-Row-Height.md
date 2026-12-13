# Cardistry Layout — Row Height Control

Demonstrates explicit grid row sizing using `minRowHeight`. The value is a minimum track height, not a forced exact height.

````cardistry
---
layout:
  parts:
    - rows: 2
      columns: 2
      minRowHeight: 110px
      cells:
        - { card: compact, row: 1, column: 1 }
        - { card: compact2, row: 1, column: 2 }
        - { card: spacious, row: 2, column: 1 }
        - { card: spacious2, row: 2, column: 2 }
appearance:
  gap: 14px
  tileStyle: strict
  minCardHeight: 100px
  maxCardHeight: 360px
  cardPadding: 16px
content:
  headingLevel: 2
---
## Compact row A <!-- cardistry:id=compact -->
Short content in a compact grid row.

## Compact row B <!-- cardistry:id=compact2 -->
A second card in the same row.

## Spacious row A <!-- cardistry:id=spacious -->
A longer content example for the second row.

- Supporting point one
- Supporting point two
- Supporting point three

## Spacious row B <!-- cardistry:id=spacious2 -->
| Item | State |
|---|---|
| Design | Ready |
| Build | In progress |
| Review | Pending |
````
