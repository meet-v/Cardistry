# Product snapshot

````cardistry
---
layout:
  parts:
    - rows: 1
      columns: 3
      minRowHeight: 190px
      cells:
        - { card: summary, row: 1, column: 1 }
        - { card: metrics, row: 1, column: 2 }
        - { card: chart, row: 1, column: 3 }
appearance:
  gap: 12px
  tileStyle: strict
  minCardHeight: 190px
  hoverLift: false
  showHeadings: true
content:
  headingLevel: 2
---
## Summary <!-- cardistry:id=summary -->
A short Markdown summary with **emphasis**, links, and callouts.

> Important note for the team.

## Metrics <!-- cardistry:id=metrics -->
| Metric | Value |
|---|---:|
| Active users | 12,400 |
| Conversion | 8.2% |

## Chart <!-- cardistry:id=chart -->
![[monthly-signups.png]]

```dataview
TABLE status, owner
FROM "Projects"
WHERE status = "Active"
```
````
