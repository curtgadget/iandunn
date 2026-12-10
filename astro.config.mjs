import { defineConfig } from 'astro/config';

// Static build — every page is prerendered to plain HTML.
// Deploys to Cloudflare Pages by serving the dist/ output directly;
// no adapter is needed until a route goes server-side.
export default defineConfig({
  site: 'https://iandunn.net',
  // The old case-studies and contact pages now live as sections of the home
  // page. A static build writes a small forwarding page for each.
  redirects: {
    '/projects': '/#build',
    '/contact': '/#contact',
  },
});
