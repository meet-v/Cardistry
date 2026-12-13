# Product Comparison Cards

A comparison layout for evaluating tools, products or alternatives. This example uses three equal-width cards, consistent attributes and a wider summary row.

````cardistry
---
layout:
  parts:
    - rows: 1
      columns: 3
      minRowHeight: 300px
      cells:
        - { card: optiona, row: 1, column: 1 }
        - { card: optionb, row: 1, column: 2 }
        - { card: optionc, row: 1, column: 3 }
    - rows: 1
      columns: 1
      minRowHeight: 150px
      cells:
        - { card: verdict, row: 1, column: 1 }
appearance:
  gap: 14px
  tileStyle: strict
  minCardHeight: 280px
  maxCardHeight: 460px
  cardPadding: 18px
  radius: 12px
  cardBorder: true
  hoverLift: true
  hoverShadow: true
content:
  headingLevel: 2
---
## Option A — Obsidian <!-- cardistry:id=optiona -->
**Best for:** Local-first knowledge management

| Attribute | Assessment |
|---|---|
| Local files | Yes |
| Markdown | Native |
| Extensibility | Plugins |
| Offline use | Strong |
| Cost | Free core app |

**Strengths**
- Local-first vault
- Large plugin ecosystem
- Plain-text Markdown

**Trade-off**
- Some workflows require plugin configuration.

## Option B — Notion <!-- cardistry:id=optionb -->
**Best for:** Collaborative workspaces

| Attribute | Assessment |
|---|---|
| Local files | Limited |
| Markdown | Supported |
| Extensibility | Integrations |
| Offline use | Limited |
| Cost | Free and paid plans |

**Strengths**
- Collaborative editing
- Databases and templates
- Hosted workspace

**Trade-off**
- Cloud-centric workflow.

## Option C — Logseq <!-- cardistry:id=optionc -->
**Best for:** Outliner-based knowledge management

| Attribute | Assessment |
|---|---|
| Local files | Supported |
| Markdown | Supported |
| Extensibility | Plugins |
| Offline use | Strong |
| Cost | Free core app |

**Strengths**
- Block-based notes
- Outliner workflow
- Local graph-oriented knowledge

**Trade-off**
- The outlining model may not suit every workflow.

## Comparison summary <!-- cardistry:id=verdict -->
| If your priority is... | Consider |
|---|---|
| Local-first Markdown vault and plugin flexibility | **Obsidian** |
| Collaborative workspace and shared databases | **Notion** |
| Outliner and block-based thinking | **Logseq** |

This is an illustrative feature comparison, not a current pricing or feature audit. Verify vendor plans and capabilities before making a purchase decision.
````
