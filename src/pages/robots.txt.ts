// Demo: block everything. For launch, switch to the production lines below.
const body = [
  'User-agent: *',
  'Disallow: /',
  '',
  '# Production:',
  '# User-agent: *',
  '# Allow: /',
  '# Sitemap: https://www.phlorum.com/sitemap-index.xml',
  '',
].join('\n');

export function GET() {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
