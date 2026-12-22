import { business } from '../data/business';

type Json = Record<string, unknown>;
const abs = (p: string) => (p.startsWith('http') ? p : business.url + p);
const areaList = (names: string[]) => names.map((n) => ({ '@type': 'AdministrativeArea', name: n }));

export function organisation(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': business.url + '/#organisation',
    name: business.name,
    url: business.url,
    telephone: business.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
      ...(business.address.street ? { streetAddress: business.address.street } : {}),
    },
    areaServed: areaList(['Brighton and Hove', 'East Sussex', 'West Sussex']),
    award: business.awards.map((a) => a.name),
  };
}

export function service(o: { name: string; description: string; path: string; areas: string[] }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: o.name,
    description: o.description,
    url: abs(o.path),
    provider: { '@id': business.url + '/#organisation' },
    areaServed: areaList(o.areas),
  };
}

export function faqPage(items: { q: string; a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
}

export function breadcrumbs(trail: { name: string; path: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: abs(t.path) })),
  };
}

export function person(p: { name: string; role: string; path: string }): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: p.name,
    jobTitle: p.role,
    url: abs(p.path),
    worksFor: { '@id': business.url + '/#organisation' },
  };
}

export function article(a: {
  title: string;
  description: string;
  path: string;
  published: string;
  modified?: string;
  author: { name: string; path?: string };
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: abs(a.path),
    datePublished: a.published,
    dateModified: a.modified ?? a.published,
    author: a.author.path
      ? { '@type': 'Person', name: a.author.name, url: abs(a.author.path) }
      : { '@id': business.url + '/#organisation', '@type': 'Organization', name: a.author.name },
    publisher: { '@id': business.url + '/#organisation' },
  };
}
