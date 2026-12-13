import { Plugin, parseYaml } from 'obsidian';
import { AUTO_LAYOUT_COLUMNS, AUTO_LAYOUT_MIN_ROW_HEIGHT, DEFAULT_APPEARANCE, DEFAULT_CONTENT, DEFAULT_SETTINGS } from './config/defaults';
import { parseCardistryBlock } from './config/parser';
import { CardistryRenderChild } from './render/cardistry-renderer';
import { CardistrySettingTab } from './settings/settings-tab';
import type { CardistrySettings, LayoutConfig } from './types/config';
import { safeAppearance, validateLayout } from './utils/validation';

const DEFAULT_LAYOUT_YAML = '';

function createAutoLayout(cardIds: string[]): LayoutConfig {
  const rows = Math.max(1, Math.ceil(cardIds.length / AUTO_LAYOUT_COLUMNS));
  return {
    parts: [{
      rows,
      columns: AUTO_LAYOUT_COLUMNS,
      minRowHeight: AUTO_LAYOUT_MIN_ROW_HEIGHT,
      cells: cardIds.map((card, index) => ({
        card,
        row: Math.floor(index / AUTO_LAYOUT_COLUMNS) + 1,
        column: (index % AUTO_LAYOUT_COLUMNS) + 1
      }))
    }]
  };
}

export default class CardistryPlugin extends Plugin {
  settings: CardistrySettings = DEFAULT_SETTINGS;
  defaultLayout: LayoutConfig | null = null;
  defaultLayoutYaml = DEFAULT_LAYOUT_YAML;

  async onload(): Promise<void> {
    await this.loadSettings();
    this.addSettingTab(new CardistrySettingTab(this.app, this));
    this.registerMarkdownCodeBlockProcessor('cardistry', async (source, element, context) => {
      const parsed = parseCardistryBlock(source, this.settings.content.headingLevel);
      const layout = parsed.config.layout ?? this.defaultLayout ?? createAutoLayout([...parsed.cards.keys()]);
      const appearance = safeAppearance(
        { ...this.settings.appearance, ...(parsed.config.appearance ?? {}) },
        DEFAULT_APPEARANCE
      );
      context.addChild(new CardistryRenderChild(
        element,
        this.app,
        parsed,
        layout,
        appearance,
        context.sourcePath
      ));
    });
  }

  async loadSettings(): Promise<void> {
    const saved = await this.loadData() as Partial<CardistrySettings> & { defaultLayoutYaml?: string } | null;
    this.settings = {
      appearance: safeAppearance(saved?.appearance, DEFAULT_APPEARANCE),
      content: {
        headingLevel: typeof saved?.content?.headingLevel === 'number'
          && Number.isInteger(saved.content.headingLevel)
          && saved.content.headingLevel >= 1 && saved.content.headingLevel <= 6
          ? saved.content.headingLevel
          : DEFAULT_CONTENT.headingLevel
      }
    };
    this.defaultLayoutYaml = typeof saved?.defaultLayoutYaml === 'string' ? saved.defaultLayoutYaml : DEFAULT_LAYOUT_YAML;
    this.refreshDefaultLayout();
  }

  async saveSettings(): Promise<void> {
    await this.saveData({
      ...this.settings,
      defaultLayoutYaml: this.defaultLayoutYaml
    });
  }

  refreshDefaultLayout(): string | null {
    if (!this.defaultLayoutYaml.trim()) {
      this.defaultLayout = null;
      return null;
    }
    try {
      const parsed: unknown = parseYaml(this.defaultLayoutYaml);
      const result = validateLayout(parsed);
      this.defaultLayout = result.layout;
      return result.errors.length > 0 ? result.errors.join(' ') : null;
    } catch (error) {
      this.defaultLayout = null;
      return error instanceof Error ? error.message : 'Invalid layout YAML.';
    }
  }
}
