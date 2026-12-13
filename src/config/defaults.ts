import type { AppearanceConfig, CardistrySettings, ContentConfig } from '../types/config';

export const AUTO_LAYOUT_COLUMNS = 3;
export const AUTO_LAYOUT_MIN_ROW_HEIGHT = '180px';

export const DEFAULT_APPEARANCE: AppearanceConfig = {
  gap: '10px',
  cardPadding: '14px',
  cardBackground: 'var(--background-secondary)',
  radius: '8px',
  headingDivider: true,
  headingColor: false,
  headingColorValue: 'var(--text-accent)',
  cardBorder: true,
  borderColor: 'var(--background-modifier-border)',
  borderWidth: '1px',
  hoverHighlight: true,
  hoverLift: true,
  hoverShadow: true,
  hoverGlow: false,
  hoverGlowColor: 'var(--interactive-accent)',
  headingSize: '1.1em',
  contentSize: '1em',
  tileStyle: 'content',
  minCardHeight: '150px',
  maxCardHeight: '480px',
  horizontalOverflow: 'auto',
  verticalOverflow: 'auto',
  showHeadings: true
};

export const DEFAULT_CONTENT: ContentConfig = { headingLevel: 2 };

export const DEFAULT_SETTINGS: CardistrySettings = {
  appearance: DEFAULT_APPEARANCE,
  content: DEFAULT_CONTENT
};
