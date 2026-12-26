export const MODES = [
  { label: 'Хамали и транспорт', ask: 'хамали и транспорт' },
  { label: 'Само хамали', ask: 'само хамали' },
  { label: 'Само транспорт', ask: 'само транспорт' },
] as const;

/** Редът съвпада с колоните в снимката на пълния камион. */
export const GOODS = [
  { label: 'Мебели', hint: 'цели и разглобени' },
  { label: 'Покъщнина', hint: 'дрехи, бяла и черна техника' },
  { label: 'Палети', hint: 'лепила, бои, стоки' },
  { label: 'Строителни материали', hint: 'стиропор, мрежи' },
  { label: 'Дървен материал', hint: 'дъски, греди, дърва' },
  { label: 'Пелети', hint: 'за отопление' },
  { label: 'Книги и документи', hint: 'папки, архив' },
  { label: 'Друго', hint: 'опишете го в бележката' },
] as const;

export const FIELDS = ['from', 'to', 'floor', 'date', 'note'] as const;
export type Field = (typeof FIELDS)[number];

export interface Quote {
  mode: number;
  items: readonly number[];
  fields: Partial<Record<Field, string>>;
}

export const EMPTY_QUOTE: Quote = { mode: 0, items: [], fields: {} };

const COLUMN_START = 4.1;
const COLUMN_WIDTH = 8.49;

/** Изрязва от снимката на пълния камион само колоната на един предмет. */
export function clipFor(item: number): string {
  if (item === 7) return 'polygon(62.5% 21%,72.4% 21%,72.4% 67%,63.6% 67%,63.6% 53%,62.5% 53%)';
  const left = COLUMN_START + COLUMN_WIDTH * item;
  return `inset(21% ${(100 - left - COLUMN_WIDTH).toFixed(2)}% 33% ${left.toFixed(2)}%)`;
}

/** Кой предмет е докоснат, по хоризонтална позиция в проценти. */
export function itemAt(percent: number): number | null {
  const item = Math.floor((percent - COLUMN_START) / COLUMN_WIDTH);
  return item >= 0 && item < GOODS.length ? item : null;
}

export const toggle = (items: readonly number[], item: number): number[] =>
  items.includes(item) ? items.filter((i) => i !== item) : [...items, item].sort((a, b) => a - b);

export function buildMessage({ mode, items, fields }: Quote): string {
  const value = (field: Field) => (fields[field] ?? '').trim();
  const lines = [`Здравейте! Търся ${(MODES[mode] ?? MODES[0]).ask}.`];
  const goods = items.flatMap((i) => GOODS[i]?.label.toLowerCase() ?? []);
  if (goods.length) lines.push(`Товар: ${goods.join(', ')}.`);
  if (value('from')) lines.push(`Откъде: ${value('from')}`);
  if (value('to')) lines.push(`Докъде: ${value('to')}`);
  if (value('floor')) lines.push(`Етаж: ${value('floor')}`);
  const [year, month, day] = value('date').split('-');
  if (year && month && day) lines.push(`Кога: ${Number(day)}.${month}.${year} г.`);
  if (value('note')) lines.push(`Бележка: ${value('note')}`);
  lines.push('Моля за оферта.');
  return lines.join('\n');
}

/** „?&body=“ работи и на iPhone, и на Android. */
export const smsHref = (phone: string, message: string): string => `sms:${phone}?&body=${encodeURIComponent(message)}`;
