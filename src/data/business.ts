// Single source of truth for facts. Anything unverified is marked TODO(#117).
const AREAS = ['Brighton and Hove', 'East Sussex', 'West Sussex'];

export const business = {
  name: 'Phlorum',
  legalName: 'Phlorum Limited', // TODO(#117): confirm with Phlorum (legal name, company number)
  url: 'https://www.phlorum.com',
  phone: '01273 307167',
  phoneHref: 'tel:+441273307167',
  email: null as string | null, // TODO(#117): confirm with Phlorum (enquiries email)
  address: {
    locality: 'Woodingdean, Brighton',
    region: 'East Sussex',
    country: 'GB',
    street: null as string | null, // TODO(#117): confirm with Phlorum (street address and postcode)
  },
  rating: { value: '5.0', count: 538, source: 'Google' },
  yearsInBusiness: 23,
  founded: null as number | null, // TODO(#117): confirm with Phlorum (founding year)
  guarantee: '10-year knotweed guarantee',
  freeKnotweedId: 'Free Japanese knotweed photo identification',
  awards: [
    { name: 'PCA Contractor of the Year 2025', short: 'Contractor of the Year', year: 2025, by: 'Property Care Association' },
  ],
  accreditations: [
    { name: 'Property Care Association (PCA) member', short: 'PCA' },
    { name: 'ISO 9001, ISO 14001 and ISO 45001 certified', short: 'ISO 9001 · 14001 · 45001' }, // TODO(#117): confirm certificate is current
  ],
  // TODO(#117): confirm with Phlorum: CIEEM membership and bat licence holder names
  team: [
    { name: 'Dr Paul Beckett', role: 'Director', slug: 'paul-beckett' }, // TODO(#117): confirm role and bio
    { name: 'Richard Schofield', role: 'Director', slug: 'richard-schofield' }, // TODO(#117): confirm role and bio
  ],
  // TODO(#117): confirm with Phlorum: prices are not on their site, so `from` is null.
  departments: [
    { slug: 'ecology', name: 'Ecology', path: '/ecology/', blurb: 'Bat, newt and habitat surveys for planning and for homeowners.', from: null as string | null, areaServed: AREAS },
    { slug: 'knotweed', name: 'Japanese knotweed', path: '/japanese-knotweed/', blurb: 'Free photo ID, surveys, removal and a 10-year guarantee.', from: null as string | null, areaServed: AREAS },
    { slug: 'bng', name: 'Biodiversity net gain', path: '/biodiversity-net-gain/', blurb: 'Baseline assessments and gain plans for planning.', from: null as string | null, areaServed: AREAS },
    { slug: 'air', name: 'Air quality, noise and odour', path: '/air-quality/', blurb: 'Assessments for planning applications and construction sites.', from: null as string | null, areaServed: ['England'] },
  ],
};

export const SITE = business.url;
