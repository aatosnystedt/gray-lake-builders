/* Reading the homepage hero at build time.

   The site must build even when Sanity is unreachable or the document has not
   been created yet, so every field falls back to the default copy in
   content/defaults.js. */

import { createClient } from '@sanity/client';

import { DEFAULT_HERO } from '../content/defaults.js';

export const HERO_FALLBACK = {
  heroHeading: DEFAULT_HERO.heading,
  heroSubheading: DEFAULT_HERO.subheading,
  heroPrimaryCtaLabel: DEFAULT_HERO.primaryCta,
  heroSecondaryCtaLabel: DEFAULT_HERO.secondaryCta,
};

const HOME_PAGE_QUERY = `*[_type == "homePage" && _id == "homePage"][0]{
  heroHeading,
  heroSubheading,
  heroPrimaryCtaLabel,
  heroSecondaryCtaLabel
}`;

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;

const client = projectId
  ? createClient({
      projectId,
      dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
      apiVersion: import.meta.env.PUBLIC_SANITY_API_VERSION || '2024-10-01',
      useCdn: false,
      perspective: 'published',
    })
  : null;

export async function getHomePage() {
  if (!client) return HERO_FALLBACK;
  try {
    return withFallbacks(await client.fetch(HOME_PAGE_QUERY));
  } catch (error) {
    console.warn('[sanity] homePage fetch failed, using fallback copy:', error.message);
    return HERO_FALLBACK;
  }
}

/* A field that is missing or blank keeps its fallback, so a half-filled
   document can never blank out part of the hero. */
function withFallbacks(doc) {
  const merged = { ...HERO_FALLBACK };
  for (const key of Object.keys(HERO_FALLBACK)) {
    const value = doc?.[key];
    if (typeof value === 'string' && value.trim()) merged[key] = value;
  }
  return merged;
}
