import { MarkdownRenderChild, MarkdownRenderer, type App } from 'obsidian';
import type { AppearanceConfig, CardDefinition, LayoutConfig, ParsedCardistryBlock } from '../types/config';

export class CardistryRenderChild extends MarkdownRenderChild {
  private disposed = false;
  constructor(
    containerEl: HTMLElement,
    private readonly app: App,
    private readonly parsed: ParsedCardistryBlock,
    private readonly layout: LayoutConfig,
    private readonly appearance: AppearanceConfig,
    private readonly sourcePath: string
  ) {
    super(containerEl);
  }

  onload(): void {
    void this.render();
  }

  onunload(): void {
    this.disposed = true;
  }

  private async render(): Promise<void> {
    if (this.parsed.errors.length > 0) {
      this.renderErrors(this.parsed.errors);
      return;
    }
    const root = this.containerEl.createDiv({ cls: 'cardistry-root' });
    this.applyAppearance(root);
    const placed = new Set<string>();

    for (const [partIndex, part] of this.layout.parts.entries()) {
      const partEl = root.createDiv({ cls: 'cardistry-part' });
      partEl.setAttribute('aria-label', `Card layout part ${partIndex + 1}`);
      partEl.style.setProperty('--cardistry-columns', String(part.columns));
      partEl.style.setProperty('--cardistry-rows', String(part.rows));
      partEl.style.setProperty('--cardistry-row-min-height', part.minRowHeight ?? this.appearance.minCardHeight);
      if (this.appearance.tileStyle === 'strict') partEl.classList.add('cardistry-part-strict');

      for (const cell of part.cells) {
        if (this.disposed) return;
        const card = this.parsed.cards.get(cell.card);
        if (!card) {
          this.renderMissingCard(partEl, cell.card, cell.row, cell.column, cell.rowSpan ?? 1, cell.columnSpan ?? 1);
          continue;
        }
        placed.add(card.id);
        await this.renderCard(partEl, card, cell.row, cell.column, cell.rowSpan ?? 1, cell.columnSpan ?? 1);
      }
    }

    const unplaced = [...this.parsed.cards.values()].filter((card) => !placed.has(card.id));
    if (unplaced.length > 0) {
      const warning = root.createDiv({ cls: 'cardistry-unplaced-warning' });
      warning.setText(`Unplaced cards: ${unplaced.map((card) => card.id).join(', ')}. Add them to the layout configuration.`);
    }
  }

  private applyAppearance(root: HTMLElement): void {
    const style = root.style;
    style.setProperty('--cardistry-gap', this.appearance.gap);
    style.setProperty('--cardistry-padding', this.appearance.cardPadding);
    style.setProperty('--cardistry-card-background', this.appearance.cardBackground);
    style.setProperty('--cardistry-radius', this.appearance.radius);
    style.setProperty('--cardistry-border-color', this.appearance.borderColor);
    style.setProperty('--cardistry-border-width', this.appearance.cardBorder ? this.appearance.borderWidth : '0px');
    style.setProperty('--cardistry-heading-size', this.appearance.headingSize);
    style.setProperty('--cardistry-content-size', this.appearance.contentSize);
    style.setProperty('--cardistry-heading-color', this.appearance.headingColorValue);
    style.setProperty('--cardistry-glow-color', this.appearance.hoverGlowColor);
    style.setProperty('--cardistry-min-height', this.appearance.minCardHeight);
    style.setProperty('--cardistry-max-height', this.appearance.maxCardHeight);
    style.setProperty('--cardistry-x-overflow', this.appearance.horizontalOverflow);
    style.setProperty('--cardistry-y-overflow', this.appearance.verticalOverflow);
    root.classList.toggle('cardistry-no-heading-divider', !this.appearance.headingDivider);
    root.classList.toggle('cardistry-no-heading-color', !this.appearance.headingColor);
    root.classList.toggle('cardistry-no-hover-highlight', !this.appearance.hoverHighlight);
    root.classList.toggle('cardistry-no-hover-lift', !this.appearance.hoverLift);
    root.classList.toggle('cardistry-no-hover-shadow', !this.appearance.hoverShadow);
    root.classList.toggle('cardistry-no-hover-glow', !this.appearance.hoverGlow);
    root.classList.toggle('cardistry-hide-headings', !this.appearance.showHeadings);
  }

  private async renderCard(
    partEl: HTMLElement,
    card: CardDefinition,
    row: number,
    column: number,
    rowSpan: number,
    columnSpan: number
  ): Promise<void> {
    const cardEl = partEl.createDiv({ cls: 'cardistry-card' });
    cardEl.style.gridRow = `${row} / span ${rowSpan}`;
    cardEl.style.gridColumn = `${column} / span ${columnSpan}`;
    cardEl.setAttribute('data-cardistry-card', card.id);

    if (this.appearance.showHeadings) {
      const heading = cardEl.createDiv({ cls: 'cardistry-card-heading' });
      heading.setText(card.title);
    }
    const body = cardEl.createDiv({ cls: 'cardistry-card-content markdown-rendered' });
    if (card.markdown.trim().length > 0) {
      try {
        await MarkdownRenderer.render(this.app, card.markdown, body, this.sourcePath, this);
        if (this.disposed) return;
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown rendering error';
        body.createDiv({ cls: 'cardistry-card-render-error', text: `Unable to render this card: ${message}` });
      }
    }
  }

  private renderMissingCard(partEl: HTMLElement, id: string, row: number, column: number, rowSpan: number, columnSpan: number): void {
    const missing = partEl.createDiv({ cls: 'cardistry-card cardistry-card-missing' });
    missing.style.gridRow = `${row} / span ${rowSpan}`;
    missing.style.gridColumn = `${column} / span ${columnSpan}`;
    missing.setText(`Card not found: ${id}`);
  }

  private renderErrors(errors: string[]): void {
    const notice = this.containerEl.createDiv({ cls: 'cardistry-error' });
    notice.createEl('strong', { text: 'Cardistry configuration error' });
    const list = notice.createEl('ul');
    errors.forEach((error) => list.createEl('li', { text: error }));
  }
}
