import { z } from 'astro/zod';

const link = z.object({ name: z.string().min(1), path: z.string().startsWith('/') });

// One schema for department hubs, service pages, area pages and service x area pages.
export const pageSchema = z.object({
  kind: z.enum(['department', 'service', 'area', 'areaService']),
  path: z.string().startsWith('/').endsWith('/'),
  title: z.string().min(10),
  description: z.string().min(50).max(165),
  h1: z.string().min(5),
  answer: z.string().min(40), // answer-first paragraph under the H1
  serviceName: z.string().optional(), // for Service JSON-LD
  areas: z.array(z.string()).min(1), // areaServed names, never "United Kingdom"
  crumbs: z.array(link).min(1),
  priceFrom: z.string().nullable().default(null), // TODO(#117): prices not on Phlorum's site
  season: z.string().optional(),
  facts: z.array(z.object({ k: z.string(), v: z.string() })).default([]),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  related: z.array(link).default([]),
  areaLinks: z.array(link).default([]),
});
export type PageData = z.infer<typeof pageSchema>;

// Guides: dated, answer-first articles with FAQs, written by the team.
export const guideSchema = z.object({
  slug: z.string().min(3),
  title: z.string().min(10),
  description: z.string().min(50).max(165),
  h1: z.string().min(5),
  answer: z.string().min(40),
  audience: z.string(),
  published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  related: z.array(link).default([]),
});
export type GuideData = z.infer<typeof guideSchema>;
