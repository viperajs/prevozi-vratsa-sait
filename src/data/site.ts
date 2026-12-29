/** Данните на фирмата на едно място: оттук ги вземат страниците, футърът и структурираните данни за Google. */
export const SITE = {
  url: 'https://www.prevozivratsa.com',
  name: 'Превози Враца',
  legalName: 'ЛУКС-СТРОЙ ВРАЦА ЕООД',
  /** Дейността на фирмата по Търговския регистър. */
  activity: 'Строителство и вътрешни ремонти',
  owner: 'Пламен Цеков Нешев',
  ownerTrade: 'строител',
  /** ЕИК, седалище и адрес на управление по Търговския регистър (чл. 13 от Търговския закон). */
  eik: '208625721',
  seat: 'гр. Враца 3000, ж.к. Дъбника, бл. 37, вх. Б, ет. 8, ап. 45',
  phone: '+359887222602',
  phoneText: '+359 887 222 602',
  /** Улица и номер. Попълнете ги точно както са в Google Business Profile. */
  street: '' as string,
  postalCode: '' as string,
  city: 'Враца',
  region: 'Област Враца',
  country: 'BG',
  /** Адреси на профилите на фирмата (Google Maps, Facebook). */
  profiles: [] as string[],
} as const;

export const TEL = `tel:${SITE.phone}`;

/** Последна промяна в съдържанието, за sitemap.xml. */
export const UPDATED = '2026-12-30';

export interface Day {
  name: string;
  schema: string;
  /** Час на отваряне и затваряне; null е почивен ден. */
  hours: readonly [open: number, close: number] | null;
}

/** Седмицата започва от понеделник. */
export const WEEK: readonly Day[] = [
  { name: 'Понеделник', schema: 'Monday', hours: [8, 20] },
  { name: 'Вторник', schema: 'Tuesday', hours: [8, 20] },
  { name: 'Сряда', schema: 'Wednesday', hours: [8, 20] },
  { name: 'Четвъртък', schema: 'Thursday', hours: [8, 20] },
  { name: 'Петък', schema: 'Friday', hours: [8, 20] },
  { name: 'Събота', schema: 'Saturday', hours: [8, 12] },
  { name: 'Неделя', schema: 'Sunday', hours: null },
];

export const REVIEWS = [
  { text: 'Страхотна работа, много добър екип и отлична организация.', author: 'Ангел Григоров' },
  { text: 'Много бързо отзоваване, чудесна работа и страхотно отношение. Благодаря ви!', author: 'Мария Костадинова' },
  { text: 'Благодарна съм, че ви открих. Чудесно свършена работа и страхотен екип, който бих препоръчала на всеки.', author: 'Кремена Петрова' },
] as const;
