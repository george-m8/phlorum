import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { pageSchema } from '../src/lib/pageSchema';

const ok = {
  kind: 'service', path: '/x/', title: 'A long enough title', h1: 'Heading',
  description: 'A description that is comfortably longer than fifty characters in total.',
  answer: 'An answer-first paragraph that is long enough to pass the check.',
  areas: ['East Sussex'], crumbs: [{ name: 'X', path: '/x/' }],
};

describe('page schema', () => {
  it('accepts a complete page', () => expect(pageSchema.safeParse(ok).success).toBe(true));
  it('rejects a missing title', () => expect(pageSchema.safeParse({ ...ok, title: undefined }).success).toBe(false));
  it('rejects a missing description', () => expect(pageSchema.safeParse({ ...ok, description: undefined }).success).toBe(false));
  it('rejects a path without trailing slash', () => expect(pageSchema.safeParse({ ...ok, path: '/x' }).success).toBe(false));
});

describe('content files', () => {
  const dir = 'src/content/pages';
  const files = readdirSync(dir).filter((f) => f.endsWith('.md'));
  const fm = (s: string) => s.split('---')[1];
  it('have unique paths and titles', () => {
    const paths = files.map((f) => /^path: (.*)$/m.exec(fm(readFileSync(`${dir}/${f}`, 'utf8')))?.[1]);
    expect(new Set(paths).size).toBe(files.length);
    const titles = files.map((f) => /^title: (.*)$/m.exec(fm(readFileSync(`${dir}/${f}`, 'utf8')))?.[1]);
    expect(new Set(titles).size).toBe(files.length);
  });
  it('never say United Kingdom as an area', () => {
    for (const f of files) expect(readFileSync(`${dir}/${f}`, 'utf8')).not.toMatch(/areaServed.*United Kingdom|- United Kingdom/);
  });
});

describe('guides', () => {
  const dir = 'src/content/guides';
  it('have unique slugs and a published date', () => {
    const slugs: string[] = [];
    for (const f of readdirSync(dir)) {
      const raw = readFileSync(`${dir}/${f}`, 'utf8').split('---')[1];
      slugs.push(/^slug: (.*)$/m.exec(raw)![1]);
      expect(raw, f).toMatch(/^published: "\d{4}-\d{2}-\d{2}"$/m);
    }
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
