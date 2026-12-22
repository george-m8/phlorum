import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Runs against the built site: `npm run build` first (npm run check:dist does both).
const DIST = 'dist';
const built = existsSync(DIST);

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === '_astro' ? [] : htmlFiles(p);
    return p.endsWith('.html') ? [p] : [];
  });
}

const pages = built ? htmlFiles(DIST).map((p) => ({ p, html: readFileSync(p, 'utf8') })) : [];
const urlOf = (p: string) => '/' + p.replace(/^dist\//, '').replace(/index\.html$/, '');
const live = pages.filter((x) => !/<meta name="robots" content="[^"]*noindex/.test(x.html) && !x.p.endsWith('404.html'));

describe.skipIf(!built)('built pages', () => {
  it('has pages', () => expect(pages.length).toBeGreaterThan(20));

  it('every page has exactly one H1', () => {
    const bad = pages.filter((x) => (x.html.match(/<h1[\s>]/g) || []).length !== 1).map((x) => x.p);
    expect(bad).toEqual([]);
  });

  it('indexable pages have unique titles and descriptions', () => {
    for (const re of [/<title>([^<]*)<\/title>/, /<meta name="description" content="([^"]*)"/]) {
      const seen = new Map<string, string>();
      const dupes: string[] = [];
      for (const x of live) {
        const v = x.html.match(re)?.[1];
        expect(v, x.p).toBeTruthy();
        if (seen.has(v!)) dupes.push(`${x.p} = ${seen.get(v!)}`);
        seen.set(v!, x.p);
      }
      expect(dupes).toEqual([]);
    }
  });

  it('indexable pages have a canonical link', () => {
    expect(live.filter((x) => !/<link rel="canonical"/.test(x.html)).map((x) => x.p)).toEqual([]);
  });

  it('not-in-demo is noindex', () => {
    const x = pages.find((y) => y.p.includes('not-in-demo'));
    expect(x?.html).toMatch(/noindex/);
  });

  it('JSON-LD parses on every page', () => {
    for (const x of pages)
      for (const m of x.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))
        expect(() => JSON.parse(m[1]), x.p).not.toThrow();
  });

  it('internal links resolve', () => {
    const urls = new Set(pages.map((x) => urlOf(x.p)));
    const missing: string[] = [];
    for (const x of pages)
      for (const m of x.html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
        const h = m[1];
        if (h.startsWith('//')) continue;
        if (urls.has(h) || existsSync(join(DIST, h))) continue;
        missing.push(`${x.p} -> ${h}`);
      }
    expect([...new Set(missing)]).toEqual([]);
  });

  it('images have alt text and dimensions', () => {
    const bad: string[] = [];
    for (const x of pages)
      for (const m of x.html.matchAll(/<img\b[^>]*>/g)) {
        if (!/\balt(=|\s|>)/.test(m[0]) || !/\bwidth=/.test(m[0]) || !/\bheight=/.test(m[0])) bad.push(`${x.p}: ${m[0].slice(0, 80)}`);
      }
    expect(bad).toEqual([]);
  });

  it('uses one phone number across the site', () => {
    const nums = new Set<string>();
    for (const x of pages)
      for (const m of x.html.matchAll(/href="tel:([^"]+)"/g)) nums.add(m[1].replace(/\s/g, ''));
    expect(nums.size).toBeLessThanOrEqual(1);
  });
});
