import { parseYaml } from 'obsidian';
import type { CardDefinition, NoteConfig, ParsedCardistryBlock } from '../types/config';
import { validateLayout } from '../utils/validation';

const HEADER_DELIMITER = /^---\s*$/;
const HEADING_ID = /<!--\s*cardistry:id=([a-zA-Z0-9_-]+)\s*-->\s*$/;

function slugify(value: string): string {
  return value.toLowerCase().trim()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'card';
}

function parseHeader(source: string): { config: NoteConfig; markdown: string; errors: string[] } {
  const lines = source.replace(/^\uFEFF/, '').split(/\r?\n/);
  if (!HEADER_DELIMITER.test(lines[0] ?? '')) return { config: {}, markdown: source, errors: [] };
  const end = lines.findIndex((line, index) => index > 0 && HEADER_DELIMITER.test(line));
  if (end < 0) return { config: {}, markdown: source, errors: ['Configuration header is missing its closing --- delimiter.'] };
  try {
    const parsed: unknown = parseYaml(lines.slice(1, end).join('\n'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { config: {}, markdown: lines.slice(end + 1).join('\n'), errors: ['Configuration must be a YAML mapping.'] };
    }
    const config = parsed as NoteConfig;
    const errors: string[] = [];
    if (config.layout !== undefined) {
      const result = validateLayout(config.layout);
      if (result.layout) config.layout = result.layout;
      else errors.push(...result.errors);
    }
    return { config, markdown: lines.slice(end + 1).join('\n'), errors };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown YAML parsing error';
    return { config: {}, markdown: lines.slice(end + 1).join('\n'), errors: [`Invalid YAML configuration: ${message}`] };
  }
}

function isFenceLine(line: string): boolean {
  return /^\s*(```+|~~~+)/.test(line);
}

function parseCards(markdown: string, headingLevel: number): { cards: Map<string, CardDefinition>; errors: string[] } {
  const cards = new Map<string, CardDefinition>();
  const errors: string[] = [];
  const lines = markdown.split(/\r?\n/);
  const headingPattern = new RegExp(`^(#{${headingLevel}})\\s+(.+?)\\s*$`);
  let active: CardDefinition | null = null;
  let fenceMarker: string | null = null;

  const commit = (): void => {
    if (!active) return;
    active.markdown = active.markdown.trim();
    if (cards.has(active.id)) {
      if (active.explicitId) errors.push(`Card ID "${active.id}" is used more than once.`);
      else {
        const baseId = active.id;
        let suffix = 2;
        while (cards.has(`${baseId}-${suffix}`)) suffix += 1;
        active.id = `${baseId}-${suffix}`;
        cards.set(active.id, active);
      }
    } else {
      cards.set(active.id, active);
    }
    active = null;
  };

  for (const line of lines) {
    if (isFenceLine(line)) {
      const marker = line.trim().slice(0, 3);
      if (!fenceMarker) fenceMarker = marker;
      else if (marker === fenceMarker) fenceMarker = null;
      if (active) active.markdown += `${line}\n`;
      continue;
    }
    if (!fenceMarker) {
      const match = headingPattern.exec(line);
      if (match) {
        commit();
        const headingText = match[2] ?? '';
        const idMatch = HEADING_ID.exec(headingText);
        const title = headingText.replace(HEADING_ID, '').trim();
        const id = idMatch?.[1] ?? slugify(title);
        active = { id, title, markdown: '', explicitId: Boolean(idMatch) };
        continue;
      }
    }
    if (active) active.markdown += `${line}\n`;
  }
  commit();
  return { cards, errors };
}

/** Parse one Cardistry code block without mutating its Markdown source. */
export function parseCardistryBlock(source: string, defaultHeadingLevel: number): ParsedCardistryBlock {
  const header = parseHeader(source);
  const requestedLevel = header.config.content?.headingLevel;
  const headingLevel = typeof requestedLevel === 'number' && Number.isInteger(requestedLevel)
    && requestedLevel >= 1 && requestedLevel <= 6 ? requestedLevel : defaultHeadingLevel;
  const parsedCards = parseCards(header.markdown, headingLevel);
  return { config: header.config, cards: parsedCards.cards, errors: [...header.errors, ...parsedCards.errors] };
}
