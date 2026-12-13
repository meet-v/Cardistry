import type { AppearanceConfig, GridCellConfig, LayoutConfig, LayoutPartConfig, TileStyle } from '../types/config';

const SAFE_LENGTH = /^(?:\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw)|0)$/i;
const SAFE_COLOR = /^(?:#[0-9a-f]{3,8}|[a-z]+|rgba?\([\d\s.,%/+-]+\)|hsla?\([\d\s.,%+-]+\)|var\(--[a-z0-9-]+\))$/i;

export function safeLength(value: unknown, fallback: string): string {
  return typeof value === 'string' && SAFE_LENGTH.test(value.trim()) ? value.trim() : fallback;
}

export function safeMaxLength(value: unknown, fallback: string): string {
  return value === 'none' ? 'none' : safeLength(value, fallback);
}

export function safeColor(value: unknown, fallback: string): string {
  return typeof value === 'string' && SAFE_COLOR.test(value.trim()) ? value.trim() : fallback;
}

export function safeAppearance(input: unknown, fallback: AppearanceConfig): AppearanceConfig {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { ...fallback };
  const raw = input as Record<string, unknown>;
  const bool = (key: keyof AppearanceConfig): boolean => typeof raw[key] === 'boolean' ? raw[key] as boolean : fallback[key] as boolean;
  const overflow = (key: 'horizontalOverflow' | 'verticalOverflow'): 'auto' | 'hidden' | 'visible' =>
    raw[key] === 'hidden' || raw[key] === 'visible' || raw[key] === 'auto' ? raw[key] : fallback[key];
  const tileStyle: TileStyle = raw.tileStyle === 'strict' || raw.tileStyle === 'content' ? raw.tileStyle : fallback.tileStyle;
  return {
    gap: safeLength(raw.gap, fallback.gap),
    cardPadding: safeLength(raw.cardPadding, fallback.cardPadding),
    cardBackground: safeColor(raw.cardBackground, fallback.cardBackground),
    radius: safeLength(raw.radius, fallback.radius),
    headingDivider: bool('headingDivider'),
    headingColor: bool('headingColor'),
    headingColorValue: safeColor(raw.headingColorValue, fallback.headingColorValue),
    cardBorder: bool('cardBorder'),
    borderColor: safeColor(raw.borderColor, fallback.borderColor),
    borderWidth: safeLength(raw.borderWidth, fallback.borderWidth),
    hoverHighlight: bool('hoverHighlight'),
    hoverLift: bool('hoverLift'),
    hoverShadow: bool('hoverShadow'),
    hoverGlow: bool('hoverGlow'),
    hoverGlowColor: safeColor(raw.hoverGlowColor, fallback.hoverGlowColor),
    headingSize: safeLength(raw.headingSize, fallback.headingSize),
    contentSize: safeLength(raw.contentSize, fallback.contentSize),
    tileStyle,
    minCardHeight: safeLength(raw.minCardHeight, fallback.minCardHeight),
    maxCardHeight: safeMaxLength(raw.maxCardHeight, fallback.maxCardHeight),
    horizontalOverflow: overflow('horizontalOverflow'),
    verticalOverflow: overflow('verticalOverflow'),
    showHeadings: bool('showHeadings')
  };
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0 && value <= 24;
}

function validateCell(value: unknown, rows: number, columns: number): value is GridCellConfig {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const cell = value as Record<string, unknown>;
  const rowSpan = cell.rowSpan ?? 1;
  const columnSpan = cell.columnSpan ?? 1;
  return typeof cell.card === 'string' && /^[a-zA-Z0-9_-]+$/.test(cell.card)
    && isPositiveInteger(cell.row) && isPositiveInteger(cell.column)
    && isPositiveInteger(rowSpan) && isPositiveInteger(columnSpan)
    && (cell.row as number) + (rowSpan as number) - 1 <= rows
    && (cell.column as number) + (columnSpan as number) - 1 <= columns;
}

export function validateLayout(value: unknown): { layout: LayoutConfig | null; errors: string[] } {
  const errors: string[] = [];
  if (!value || typeof value !== 'object' || !Array.isArray((value as Record<string, unknown>).parts)) {
    return { layout: null, errors: ['Layout must contain a parts array.'] };
  }
  const parts: LayoutPartConfig[] = [];
  const usedCards = new Set<string>();
  const rawParts = (value as { parts: unknown[] }).parts;
  if (rawParts.length === 0 || rawParts.length > 12) errors.push('Layout must contain between 1 and 12 parts.');
  rawParts.slice(0, 12).forEach((rawPart, index) => {
    if (!rawPart || typeof rawPart !== 'object' || Array.isArray(rawPart)) {
      errors.push(`Part ${index + 1} is invalid.`);
      return;
    }
    const part = rawPart as Record<string, unknown>;
    const rows = part.rows;
    const columns = part.columns;
    if (!isPositiveInteger(rows) || !isPositiveInteger(columns) || !Array.isArray(part.cells)) {
      errors.push(`Part ${index + 1} needs positive rows/columns and a cells array.`);
      return;
    }
    const cells: GridCellConfig[] = [];
    const occupied = new Set<string>();
    for (const rawCell of part.cells) {
      if (!validateCell(rawCell, rows, columns)) {
        errors.push(`Part ${index + 1} contains an invalid or out-of-bounds cell.`);
        continue;
      }
      if (usedCards.has(rawCell.card)) {
        errors.push(`Card "${rawCell.card}" is placed more than once.`);
        continue;
      }
      const rowSpan = rawCell.rowSpan ?? 1;
      const columnSpan = rawCell.columnSpan ?? 1;
      let overlaps = false;
      for (let row = rawCell.row; row < rawCell.row + rowSpan; row += 1) {
        for (let column = rawCell.column; column < rawCell.column + columnSpan; column += 1) {
          const coordinate = `${row}:${column}`;
          if (occupied.has(coordinate)) overlaps = true;
          occupied.add(coordinate);
        }
      }
      if (overlaps) {
        errors.push(`Part ${index + 1} contains overlapping cells for card "${rawCell.card}".`);
        continue;
      }
      usedCards.add(rawCell.card);
      cells.push({ ...rawCell, rowSpan, columnSpan });
    }
    parts.push({
      rows,
      columns,
      cells,
      minRowHeight: safeLength(part.minRowHeight, '160px')
    });
  });
  return { layout: errors.length ? null : { parts }, errors };
}
