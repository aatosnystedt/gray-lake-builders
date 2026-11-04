// @ts-check
import { defineConfig } from 'astro/config';

// Static build. Content is fetched from Sanity at build time, so a change
// published in the Studio shows after the next build and deploy.
export default defineConfig({
  // Swap for the live domain at launch
  site: 'https://gray-lake-builders.remodelrevenue.com',
});
