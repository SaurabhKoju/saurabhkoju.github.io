# saurabhkoju.com.np

Personal academic website of Saurabh Koju, built with [Astro](https://astro.build/).

## Local Development

```bash
npm install
npm run dev
```

## Structure

- `src/data/site.ts` — site metadata, navigation, links, ListenBrainz/Last.fm username, and homepage epigraph
- `src/data/publications.ts` — publications list, summaries, links, and BibTeX entries
- `src/content/blog/` — technical blog posts (Markdown + build-time KaTeX math)
- `src/content/thoughts/` — unlisted personal notes & reflections (`/thoughts/`, excluded from sitemap)
- `public/assets/` — profile photo, publication preview figures, and `CV.pdf`
