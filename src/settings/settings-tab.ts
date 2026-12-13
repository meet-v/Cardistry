import { PluginSettingTab, Setting, type App } from 'obsidian';
import type CardistryPlugin from '../main';
import type { AppearanceConfig } from '../types/config';

export class CardistrySettingTab extends PluginSettingTab {
  constructor(app: App, private readonly plugin: CardistryPlugin) {
    super(app, plugin);
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();
    const appearance = this.plugin.settings.appearance;

    const layoutStatus = containerEl.createEl('p', { cls: 'setting-item-description' });
    const updateLayoutStatus = (): void => {
      const error = this.plugin.refreshDefaultLayout();
      layoutStatus.setText(error ? `Invalid layout; automatic card flow will be used. ${error}` : this.plugin.defaultLayout ? 'Default layout is valid.' : 'Automatic three-column card flow is active.');
    };
    new Setting(containerEl)
      .setName('Default layout')
      .setDesc('Optional YAML layout used when a note does not provide its own layout. Leave blank for automatic three-column card flow. Card IDs must match content headings.')
      .addTextArea((text) => text
        .setPlaceholder('Leave blank to arrange cards automatically, or define parts / rows / columns / cells...')
        .setValue(this.plugin.defaultLayoutYaml)
        .onChange(async (value) => {
          this.plugin.defaultLayoutYaml = value;
          updateLayoutStatus();
          await this.plugin.saveSettings();
        }));
    updateLayoutStatus();

    new Setting(containerEl).setName('Appearance').setHeading();
    this.addLength(containerEl, 'Card gap', 'Space between cards, for example 10px or 0.75rem.', appearance, 'gap');
    this.addLength(containerEl, 'Card padding', 'Inner spacing between the card edge and its content.', appearance, 'cardPadding');
    this.addColor(containerEl, 'Card background', 'Card surface color, for example var(--background-secondary).', appearance, 'cardBackground');
    this.addLength(containerEl, 'Corner radius', 'Card corner rounding, for example 8px.', appearance, 'radius');
    this.addToggle(containerEl, 'Show card border', 'Draw a border around each card.', appearance, 'cardBorder');
    this.addColor(containerEl, 'Border color', 'CSS color or Obsidian theme variable, for example var(--background-modifier-border).', appearance, 'borderColor');
    this.addLength(containerEl, 'Border width', 'Border thickness, for example 1px.', appearance, 'borderWidth');
    this.addToggle(containerEl, 'Show heading divider', 'Draw a divider between the card heading and its content.', appearance, 'headingDivider');
    this.addToggle(containerEl, 'Use heading accent color', 'Use the selected accent color for card headings.', appearance, 'headingColor');
    this.addColor(containerEl, 'Heading color', 'Heading color used when accent color is enabled.', appearance, 'headingColorValue');
    this.addToggle(containerEl, 'Highlight on hover', 'Change the card background when the pointer is over it.', appearance, 'hoverHighlight');
    this.addToggle(containerEl, 'Lift on hover', 'Raise the card slightly on pointer hover.', appearance, 'hoverLift');
    this.addToggle(containerEl, 'Shadow on hover', 'Add a soft shadow on pointer hover.', appearance, 'hoverShadow');
    this.addToggle(containerEl, 'Glow on hover', 'Add a subtle accent glow on pointer hover.', appearance, 'hoverGlow');
    this.addColor(containerEl, 'Hover glow color', 'Glow color, for example var(--interactive-accent).', appearance, 'hoverGlowColor');
    this.addLength(containerEl, 'Heading text size', 'CSS font size, for example 1.1em or 18px.', appearance, 'headingSize');
    this.addLength(containerEl, 'Content text size', 'CSS font size for card content, for example 1em.', appearance, 'contentSize');
    this.addDropdown(containerEl, 'Tile style', 'Strict keeps rows aligned; content-boxed lets rows grow with their content.', appearance, 'tileStyle', [
      { value: 'strict', label: 'Strict tiles' },
      { value: 'content', label: 'Content-boxed tiles' }
    ]);
    this.addLength(containerEl, 'Minimum card height', 'Minimum height for each card, for example 150px.', appearance, 'minCardHeight');
    this.addLength(containerEl, 'Maximum card height', 'Maximum height before card content scrolls. Use none to remove the limit.', appearance, 'maxCardHeight');
    this.addDropdown(containerEl, 'Horizontal overflow', 'How content wider than a card is handled.', appearance, 'horizontalOverflow', [
      { value: 'auto', label: 'Scroll when needed' }, { value: 'hidden', label: 'Clip overflow' }, { value: 'visible', label: 'Allow overflow' }
    ]);
    this.addDropdown(containerEl, 'Vertical overflow', 'How content taller than a card is handled.', appearance, 'verticalOverflow', [
      { value: 'auto', label: 'Scroll when needed' }, { value: 'hidden', label: 'Clip overflow' }, { value: 'visible', label: 'Allow overflow' }
    ]);
    this.addToggle(containerEl, 'Show card headings', 'Hide every card heading while retaining the card content.', appearance, 'showHeadings');

    new Setting(containerEl).setName('Content').setHeading();
    new Setting(containerEl)
      .setName('Card heading level')
      .setDesc('Markdown heading level used to start a new card. For example, 2 means ## Heading starts a card; deeper headings remain inside the card.')
      .addDropdown((dropdown) => dropdown
        .addOptions({ '1': 'H1 (#)', '2': 'H2 (##)', '3': 'H3 (###)', '4': 'H4 (####)', '5': 'H5 (#####)', '6': 'H6 (######)' })
        .setValue(String(this.plugin.settings.content.headingLevel))
        .onChange(async (value) => {
          this.plugin.settings.content.headingLevel = Number(value);
          await this.plugin.saveSettings();
        }));

    new Setting(containerEl).setName('Note format').setHeading();
    const example = containerEl.createEl('pre', { cls: 'cardistry-settings-example' });
    example.setText('```cardistry\n---\nlayout:\n  parts:\n    - rows: 1\n      columns: 2\n      cells:\n        - { card: overview, row: 1, column: 1 }\n        - { card: metrics, row: 1, column: 2 }\nappearance:\n  gap: 12px\n  showHeadings: true\ncontent:\n  headingLevel: 2\n---\n## Overview <!-- cardistry:id=overview -->\nMarkdown, lists, images, tables, embeds...\n\n## Metrics <!-- cardistry:id=metrics -->\nDataview or other plugin code blocks can be placed here.\n```');
    containerEl.createEl('p', { text: 'A note-level appearance or content value overrides the global default. A note-level layout replaces the default layout completely.' });
  }

  private addLength(container: HTMLElement, name: string, description: string, target: AppearanceConfig, key: 'gap' | 'cardPadding' | 'radius' | 'borderWidth' | 'headingSize' | 'contentSize' | 'minCardHeight' | 'maxCardHeight'): void {
    new Setting(container).setName(name).setDesc(description).addText((text) => text
      .setValue(target[key])
      .onChange(async (value) => {
        target[key] = value;
        await this.plugin.saveSettings();
      }));
  }

  private addColor(container: HTMLElement, name: string, description: string, target: AppearanceConfig, key: 'cardBackground' | 'borderColor' | 'headingColorValue' | 'hoverGlowColor'): void {
    new Setting(container).setName(name).setDesc(description).addText((text) => text
      .setValue(target[key])
      .onChange(async (value) => {
        target[key] = value;
        await this.plugin.saveSettings();
      }));
  }

  private addToggle(container: HTMLElement, name: string, description: string, target: AppearanceConfig, key: 'cardBorder' | 'headingDivider' | 'headingColor' | 'hoverHighlight' | 'hoverLift' | 'hoverShadow' | 'hoverGlow' | 'showHeadings'): void {
    new Setting(container).setName(name).setDesc(description).addToggle((toggle) => toggle
      .setValue(target[key])
      .onChange(async (value) => {
        target[key] = value;
        await this.plugin.saveSettings();
      }));
  }

  private addDropdown(
    container: HTMLElement,
    name: string,
    description: string,
    target: AppearanceConfig,
    key: 'tileStyle' | 'horizontalOverflow' | 'verticalOverflow',
    options: Array<{ value: string; label: string }>
  ): void {
    const optionMap = Object.fromEntries(options.map((option) => [option.value, option.label]));
    new Setting(container).setName(name).setDesc(description).addDropdown((dropdown) => dropdown
      .addOptions(optionMap)
      .setValue(target[key])
      .onChange(async (value) => {
        (target as unknown as Record<string, string>)[key] = value;
        await this.plugin.saveSettings();
      }));
  }
}

