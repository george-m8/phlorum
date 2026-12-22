import { describe, it, expect } from 'vitest';
import { organisation, service, faqPage, breadcrumbs, article, person } from '../src/lib/schema';
import { business } from '../src/data/business';

describe('schema builders', () => {
  it('organisation has NAP and award, no ratings markup', () => {
    const o = organisation() as any;
    expect(o.telephone).toBe(business.phone);
    expect(o.award[0]).toMatch(/Contractor of the Year/);
    expect(JSON.stringify(o)).not.toMatch(/AggregateRating|Review|Product/);
  });
  it('service uses named areas, never United Kingdom', () => {
    const s = service({ name: 'Bat surveys', description: 'd', path: '/x/', areas: ['East Sussex'] }) as any;
    expect(s.areaServed[0].name).toBe('East Sussex');
    for (const d of business.departments) expect(d.areaServed).not.toContain('United Kingdom');
  });
  it('faqPage shape', () => {
    const f = faqPage([{ q: 'Q?', a: 'A.' }]) as any;
    expect(f['@type']).toBe('FAQPage');
    expect(f.mainEntity[0].acceptedAnswer.text).toBe('A.');
  });
  it('breadcrumbs are positioned and absolute', () => {
    const b = breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Ecology', path: '/ecology/' }]) as any;
    expect(b.itemListElement[1].position).toBe(2);
    expect(b.itemListElement[1].item).toBe('https://www.phlorum.com/ecology/');
  });
  it('article carries author and dates; person links to org', () => {
    const a = article({ title: 't', description: 'd', path: '/g/', published: '2026-01-01', author: { name: 'A', path: '/about/' } }) as any;
    expect(a.dateModified).toBe('2026-01-01');
    expect(a.author.name).toBe('A');
    expect((person({ name: 'A', role: 'r', path: '/about/' }) as any).worksFor['@id']).toContain('#organisation');
  });
});
