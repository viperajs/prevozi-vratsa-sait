/** При услугите с `onSite` се работи на един адрес, затова „Докъде“ отпада. */
export const MODES = [
  { label: 'Хамали и транспорт', ask: 'хамали и транспорт', onSite: false },
  { label: 'Само хамали', ask: 'само хамали', onSite: false },
  { label: 'Само транспорт', ask: 'само транспорт', onSite: false },
  { label: 'Товарни услуги', ask: 'товарни услуги', onSite: false },
  { label: 'Почистване и изхвърляне', ask: 'почистване и изхвърляне', onSite: true },
  { label: 'Кърти, чисти, извозва', ask: 'къртене, чистене и извозване', onSite: true },
  { label: 'Строителство и ремонти', ask: 'строител за ремонт', onSite: true },
] as const;

/** Редът съвпада с колоните в снимката на пълния камион. */
export const GOODS = [
  { label: 'Мебели', hint: 'цели и разглобени' },
  { label: 'Покъщнина', hint: 'техника, дрехи, книги' },
  { label: 'Строителни материали', hint: 'палети, бои, стиропор' },
  { label: 'Дърва и пелети', hint: 'дъски, греди, за отопление' },
  { label: 'Друго', hint: 'опишете го в бележката' },
] as const;

export const FIELDS = ['from', 'to', 'floor', 'date', 'note'] as const;
export type Field = (typeof FIELDS)[number];

export interface Quote {
  mode: number;
  items: readonly number[];
  fields: Partial<Record<Field, string>>;
}

/** Без тези полета запитването не се изпраща. */
export const REQUIRED = { from: 'откъде', to: 'докъде', floor: 'етаж и асансьор', date: 'кога' } as const;
export type RequiredField = keyof typeof REQUIRED;

export const isOnSite = ({ mode }: Quote): boolean => (MODES[mode] ?? MODES[0]).onSite;

export const missingFields = (quote: Quote): RequiredField[] =>
  (Object.keys(REQUIRED) as RequiredField[]).filter((field) => !(field === 'to' && isOnSite(quote)) && !quote.fields[field]?.trim());

export const fieldName = (quote: Quote, field: RequiredField): string =>
  field === 'from' && isOnSite(quote) ? 'адрес' : REQUIRED[field];

export const EMPTY_QUOTE: Quote = { mode: 0, items: [], fields: {} };

/** Границите между колоните в снимката, в проценти от ширината ѝ. */
const EDGES = [5.09, 17.2, 27.18, 39.35, 50.2, 63.36] as const;

/** Изрязва от снимката на пълния камион само колоната на един предмет. */
export function clipFor(item: number): string {
  const [left = 0, right = 100] = EDGES.slice(item, item + 2);
  return `inset(21% ${(100 - right).toFixed(2)}% 33% ${left.toFixed(2)}%)`;
}

/** Кой предмет е докоснат, по хоризонтална позиция в проценти. */
export function itemAt(percent: number): number | null {
  const item = EDGES.findLastIndex((edge) => percent >= edge);
  return item >= 0 && item < GOODS.length ? item : null;
}

export const toggle = (items: readonly number[], item: number): number[] =>
  items.includes(item) ? items.filter((i) => i !== item) : [...items, item].sort((a, b) => a - b);

export function buildMessage(quote: Quote): string {
  const { mode, items, fields } = quote;
  const onSite = isOnSite(quote);
  const value = (field: Field) => (fields[field] ?? '').trim();
  const lines = [`Здравейте! Търся ${(MODES[mode] ?? MODES[0]).ask}.`];
  const goods = items.flatMap((i) => GOODS[i]?.label.toLowerCase() ?? []);
  if (goods.length) lines.push(`Товар: ${goods.join(', ')}.`);
  if (value('from')) lines.push(`${onSite ? 'Адрес' : 'Откъде'}: ${value('from')}`);
  if (value('to') && !onSite) lines.push(`Докъде: ${value('to')}`);
  if (value('floor')) lines.push(`Етаж: ${value('floor')}`);
  const [year, month, day] = value('date').split('-');
  if (year && month && day) lines.push(`Кога: ${Number(day)}.${month}.${year} г.`);
  if (value('note')) lines.push(`Бележка: ${value('note')}`);
  lines.push('Моля за оферта.');
  return lines.join('\n');
}

/** Отваря чата с номера във Viber с готов текст. Плюсът в номера трябва да е кодиран. */
export const viberHref = (phone: string, message: string): string =>
  `viber://chat?number=${encodeURIComponent(phone)}&draft=${encodeURIComponent(message)}`;
