import { SITE, UPDATED, WEEK } from '../data/site.ts';
import { SERVICES, pathOf, type ARTICLE, type Service } from '../data/services.ts';
import { clock } from './hours.ts';

type Node = Record<string, unknown>;
export interface Crumb { name: string; path: string }

const abs = (path: string): string => new URL(path, SITE.url).href;
const BUSINESS_ID = abs('/#firma');
const WEBSITE_ID = abs('/#website');

const AREA: readonly Node[] = [
  { '@type': 'City', name: SITE.city },
  { '@type': 'AdministrativeArea', name: SITE.region },
];

export function business(): Node {
  return {
    '@type': 'MovingCompany',
    '@id': BUSINESS_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: abs('/'),
    telephone: SITE.phone,
    image: abs('/img/og.jpg'),
    logo: abs('/icon.png'),
    address: {
      '@type': 'PostalAddress',
      ...(SITE.street ? { streetAddress: SITE.street } : {}),
      ...(SITE.postalCode ? { postalCode: SITE.postalCode } : {}),
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: AREA,
    openingHoursSpecification: WEEK.flatMap(({ schema, hours }) =>
      hours ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: schema, opens: clock(hours[0]), closes: clock(hours[1]) }] : [],
    ),
    ...(SITE.profiles.length ? { sameAs: SITE.profiles } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Услуги',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: abs(pathOf(s.slug)) },
      })),
    },
  };
}

export const website = (): Node => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE.name,
  url: abs('/'),
  inLanguage: 'bg-BG',
  publisher: { '@id': BUSINESS_ID },
});

export const service = (s: Service): Node => ({
  '@type': 'Service',
  name: s.heading,
  serviceType: s.name,
  description: s.description,
  url: abs(pathOf(s.slug)),
  provider: { '@id': BUSINESS_ID },
  areaServed: AREA,
});

export const article = (a: typeof ARTICLE): Node => ({
  '@type': 'Article',
  headline: a.name,
  description: a.description,
  image: abs('/img/og.jpg'),
  datePublished: a.published,
  dateModified: UPDATED,
  inLanguage: 'bg-BG',
  mainEntityOfPage: abs(pathOf(a.slug)),
  author: { '@id': BUSINESS_ID },
  publisher: { '@id': BUSINESS_ID },
});

export const breadcrumbs = (crumbs: readonly Crumb[]): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});

/** „<“ се екранира, за да не може текст да затвори script елемента. */
export const toJsonLd = (nodes: readonly Node[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replaceAll('<', '\\u003c');
