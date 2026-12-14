import { App, PluginSettingTab, Setting } from 'obsidian';
import type CardistryPlugin from '../main';

export class CardistrySettingTab extends PluginSettingTab {
  constructor(app: App, private readonly plugin: CardistryPlugin) {
    super(app, plugin);
  }

  getSettingDefinitions() {
    const appearance = 'appearance.';

    const length = (name: string, desc: string, key: string) => ({
      name,
      desc,
      control: {
        type: 'text' as const,
        key: appearance + key,
      },
    });

    const color = (name: string, desc: string, key: string) => ({
      name,
      desc,
      control: {
        type: 'text' as const,
        key: appearance + key,
      },
    });

    const toggle = (name: string, desc: string, key: string) => ({
      name,
      desc,
      control: {
        type: 'toggle' as const,
        key: appearance + key,
      },
    });

    const dropdown = (
      name: string,
      desc: string,
      key: string,
      options: Record<string, string>
    ) => ({
      name,
      desc,
      control: {
        type: 'dropdown' as const,
        key: appearance + key,
        options,
      },
    });

    return [
      // Default layout
      {
        name: 'Default layout',
        desc: 'Optional YAML layout used when a note does not provide its own layout. Leave blank for automatic three-column card flow. Card IDs must match content headings.',
        render: (setting: Setting) => {
          const layoutStatus = setting.controlEl.createEl('p', {
            cls: 'setting-item-description',
          });

          const updateLayoutStatus = (): void => {
            const error = this.plugin.refreshDefaultLayout();

            layoutStatus.setText(
              error
                ? `Invalid layout; automatic card flow will be used. ${error}`
                : this.plugin.defaultLayout
                  ? 'Default layout is valid.'
                  : 'Automatic three-column card flow is active.'
            );
          };

          setting.addTextArea((text) =>
            text
              .setPlaceholder(
                'Leave blank to arrange cards automatically, or define parts / rows / columns / cells...'
              )
              .setValue(this.plugin.defaultLayoutYaml)
              .onChange(async (value) => {
                this.plugin.defaultLayoutYaml = value;
                updateLayoutStatus();
                await this.plugin.saveSettings();
              })
          );

          updateLayoutStatus();
        },
      },

      // Appearance
      {
        type: 'group' as const,
        heading: 'Appearance',
        items: [
          length(
            'Card gap',
            'Space between cards, for example 10px or 0.75rem.',
            'gap'
          ),

          length(
            'Card padding',
            'Inner spacing between the card edge and its content.',
            'cardPadding'
          ),

          color(
            'Card background',
            'Card surface color, for example var(--background-secondary).',
            'cardBackground'
          ),

          length(
            'Corner radius',
            'Card corner rounding, for example 8px.',
            'radius'
          ),

          toggle(
            'Show card border',
            'Draw a border around each card.',
            'cardBorder'
          ),

          color(
            'Border color',
            'CSS color or Obsidian theme variable, for example var(--background-modifier-border).',
            'borderColor'
          ),

          length(
            'Border width',
            'Border thickness, for example 1px.',
            'borderWidth'
          ),

          toggle(
            'Show heading divider',
            'Draw a divider between the card heading and its content.',
            'headingDivider'
          ),

          toggle(
            'Use heading accent color',
            'Use the selected accent color for card headings.',
            'headingColor'
          ),

          color(
            'Heading color',
            'Heading color used when accent color is enabled.',
            'headingColorValue'
          ),

          toggle(
            'Highlight on hover',
            'Change the card background when the pointer is over it.',
            'hoverHighlight'
          ),

          toggle(
            'Lift on hover',
            'Raise the card slightly on pointer hover.',
            'hoverLift'
          ),

          toggle(
            'Shadow on hover',
            'Add a soft shadow on pointer hover.',
            'hoverShadow'
          ),

          toggle(
            'Glow on hover',
            'Add a subtle accent glow on pointer hover.',
            'hoverGlow'
          ),

          color(
            'Hover glow color',
            'Glow color, for example var(--interactive-accent).',
            'hoverGlowColor'
          ),

          length(
            'Heading text size',
            'CSS font size, for example 1.1em or 18px.',
            'headingSize'
          ),

          length(
            'Content text size',
            'CSS font size for card content, for example 1em.',
            'contentSize'
          ),

          dropdown(
            'Tile style',
            'Strict keeps rows aligned; content-boxed lets rows grow with their content.',
            'tileStyle',
            {
              strict: 'Strict tiles',
              content: 'Content-boxed tiles',
            }
          ),

          length(
            'Minimum card height',
            'Minimum height for each card, for example 150px.',
            'minCardHeight'
          ),

          length(
            'Maximum card height',
            'Maximum height before card content scrolls. Use none to remove the limit.',
            'maxCardHeight'
          ),

          dropdown(
            'Horizontal overflow',
            'How content wider than a card is handled.',
            'horizontalOverflow',
            {
              auto: 'Scroll when needed',
              hidden: 'Clip overflow',
              visible: 'Allow overflow',
            }
          ),

          dropdown(
            'Vertical overflow',
            'How content taller than a card is handled.',
            'verticalOverflow',
            {
              auto: 'Scroll when needed',
              hidden: 'Clip overflow',
              visible: 'Allow overflow',
            }
          ),

          toggle(
            'Show card headings',
            'Hide every card heading while retaining the card content.',
            'showHeadings'
          ),
        ],
      },

      // Content
      {
        type: 'group' as const,
        heading: 'Content',
        items: [
          {
            name: 'Card heading level',
            desc: 'Markdown heading level used to start a new card. For example, 2 means ## Heading starts a card; deeper headings remain inside the card.',
            control: {
              type: 'dropdown' as const,
              key: 'content.headingLevel',
              options: {
                '1': 'H1 (#)',
                '2': 'H2 (##)',
                '3': 'H3 (###)',
                '4': 'H4 (####)',
                '5': 'H5 (#####)',
                '6': 'H6 (######)',
              },
            },
          },
        ],
      },

      // Note format
      {
        type: 'group' as const,
        heading: 'Note format',
        items: [
          {
            name: 'Example',
            render: (setting: Setting) => {
              const example = setting.settingEl.createEl('pre', {
                cls: 'cardistry-settings-example',
              });

              example.setText(
                [
                  '```cardistry',
                  '---',
                  'layout:',
                  '  parts:',
                  '    - rows: 1',
                  '      columns: 2',
                  '      cells:',
                  '        - { card: overview, row: 1, column: 1 }',
                  '        - { card: metrics, row: 1, column: 2 }',
                  'appearance:',
                  '  gap: 12px',
                  '  showHeadings: true',
                  'content:',
                  '  headingLevel: 2',
                  '---',
                  '## Overview <!-- cardistry:id=overview -->',
                  'Markdown, lists, images, tables, embeds...',
                  '',
                  '## Metrics <!-- cardistry:id=metrics -->',
                  'Dataview or other plugin code blocks can be placed here.',
                  '```',
                ].join('\n')
              );

              setting.settingEl.createEl('p', {
                text: 'A note-level appearance or content value overrides the global default. A note-level layout replaces the default layout completely.',
                cls: 'setting-item-description',
              });
            },
          },
        ],
      },
    ];
  }
}
