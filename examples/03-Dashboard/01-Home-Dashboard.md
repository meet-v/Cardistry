# Home Dashboard

A single-page personal workspace dashboard. The values below are sample content; replace them with your own notes or supported query blocks when building a live vault dashboard.

````cardistry
---
layout:
  parts:
    - rows: 1
      columns: 1
      minRowHeight: 150px
      cells:
        - { card: quote, row: 1, column: 1 }
    - rows: 1
      columns: 4
      minRowHeight: 120px
      cells:
        - { card: tasks, row: 1, column: 1 }
        - { card: projects, row: 1, column: 2 }
        - { card: notes, row: 1, column: 3 }
        - { card: streak, row: 1, column: 4 }
    - rows: 1
      columns: 2
      minRowHeight: 240px
      cells:
        - { card: today, row: 1, column: 1 }
        - { card: progress, row: 1, column: 2 }
    - rows: 1
      columns: 1
      minRowHeight: 130px
      cells:
        - { card: quicklinks, row: 1, column: 1 }
appearance:
  gap: 12px
  tileStyle: strict
  minCardHeight: 120px
  maxCardHeight: 420px
  cardPadding: 16px
  radius: 12px
  cardBackground: var(--background-secondary)
  cardBorder: true
  hoverLift: true
  hoverShadow: true
  showHeadings: true
content:
  headingLevel: 2
---
## A thought to start with <!-- cardistry:id=quote -->
# “Great things are done by a series of small things brought together.”

— Vincent van Gogh

Make today count. Focus on the next meaningful action.

## Tasks <!-- cardistry:id=tasks -->
<small>OPEN TODAY</small>

# 08

5 completed · 3 remaining

## Projects <!-- cardistry:id=projects -->
<small>ACTIVE</small>

# 06

2 milestones approaching

## Notes <!-- cardistry:id=notes -->
<small>CREATED THIS WEEK</small>

# 12

Across 4 folders

## Streak <!-- cardistry:id=streak -->
<small>LEARNING STREAK</small>

# 14 days

Personal best: 21 days

## Today's tasks <!-- cardistry:id=today -->
- [x] Review project updates
- [x] Clear urgent messages
- [ ] Finish Cardistry showcase
- [ ] Review monthly budget
- [ ] Read for 30 minutes
- [ ] Plan tomorrow

## Project progress <!-- cardistry:id=progress -->
**Cardistry** · 75%

███████░░░

**Personal Finance** · 45%

████░░░░░░

**Writing** · 30%

███░░░░░░░

**Knowledge Vault** · 60%

██████░░░░

## Quick links <!-- cardistry:id=quicklinks -->
| Workspace | Open |
|---|---|
| Projects | [[Projects/Projects Dashboard]] |
| Tasks | [[Tasks/Task Dashboard]] |
| Journal | [[Journal/Daily Notes]] |
| Knowledge | [[Knowledge/Knowledge Home]] |
| Finance | [[Finance/Finance Dashboard]] |
````

> Note: this is a static showcase configuration. The example counters, task states and progress bars are illustrative and will not update automatically. Replace the sample values with Dataview or other supported embedded query content if you want live data.
