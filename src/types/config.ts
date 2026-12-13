export type TileStyle = 'strict' | 'content';

export interface GridCellConfig {
  card: string;
  row: number;
  column: number;
  rowSpan?: number;
  columnSpan?: number;
}

export interface LayoutPartConfig {
  rows: number;
  columns: number;
  minRowHeight?: string;
  cells: GridCellConfig[];
}

export interface LayoutConfig {
  parts: LayoutPartConfig[];
}

export interface AppearanceConfig {
  gap: string;
  cardPadding: string;
  cardBackground: string;
  radius: string;
  headingDivider: boolean;
  headingColor: boolean;
  headingColorValue: string;
  cardBorder: boolean;
  borderColor: string;
  borderWidth: string;
  hoverHighlight: boolean;
  hoverLift: boolean;
  hoverShadow: boolean;
  hoverGlow: boolean;
  hoverGlowColor: string;
  headingSize: string;
  contentSize: string;
  tileStyle: TileStyle;
  minCardHeight: string;
  maxCardHeight: string;
  horizontalOverflow: 'auto' | 'hidden' | 'visible';
  verticalOverflow: 'auto' | 'hidden' | 'visible';
  showHeadings: boolean;
}

export interface ContentConfig {
  headingLevel: number;
}

export interface NoteConfig {
  layout?: LayoutConfig;
  appearance?: Partial<AppearanceConfig>;
  content?: Partial<ContentConfig>;
}

export interface CardDefinition {
  id: string;
  title: string;
  markdown: string;
  explicitId?: boolean;
}

export interface ParsedCardistryBlock {
  config: NoteConfig;
  cards: Map<string, CardDefinition>;
  errors: string[];
}

export interface CardistrySettings {
  appearance: AppearanceConfig;
  content: ContentConfig;
}
