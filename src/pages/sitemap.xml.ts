import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET() {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  const staticPaths = ['/', '/publications/', '/blog/'];
  const postPaths = posts.map((post) => `/blog/${post.data.slug}/`);
  const allPaths = [...staticPaths, ...postPaths];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map((path) => `  <url><loc>${new URL(path, SITE.url).toString()}</loc></url>`)
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
