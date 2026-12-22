import { getCollection } from 'astro:content';
import { business } from '../data/business';

const line = (name: string, path: string, note: string) => `- [${name}](${business.url}${path}): ${note}`;

export async function GET() {
  const pages = (await getCollection('pages')).map((p) => p.data);
  const guides = (await getCollection('guides')).map((g) => g.data);
  const body = [
    `# ${business.name}`,
    '',
    `> Ecology and environmental consultancy in ${business.address.locality}, ${business.address.region}. Bat surveys, Japanese knotweed removal, biodiversity net gain and air quality, for homeowners and developers across Brighton and Hove, East Sussex and West Sussex. Rated ${business.rating.value} from ${business.rating.count} Google reviews. ${business.awards[0].name}.`,
    '',
    `Phone: ${business.phone}`,
    '',
    '## Services',
    ...pages.filter((p) => p.kind === 'department' || p.kind === 'service').map((p) => line(p.h1, p.path, p.description)),
    '',
    '## Areas',
    ...pages.filter((p) => p.kind === 'area' || p.kind === 'areaService').map((p) => line(p.h1, p.path, p.description)),
    '',
    '## Guides',
    ...guides.map((g) => line(g.h1, `/guides/${g.slug}/`, g.description)),
    '',
    '## Company',
    line('About, awards and accreditations', '/about/', 'Team, PCA Contractor of the Year 2025, accreditations'),
    line('Contact', '/contact-us/', 'Phone and enquiry form'),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
