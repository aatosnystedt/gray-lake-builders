/* Reading the homepage at build time.

   The site must build even when Sanity is unreachable or the document has not
   been created yet, so every field falls back to the default copy in
   content/defaults.js. */

import { existsSync, readFileSync } from 'node:fs';

import { createClient } from '@sanity/client';

import { DEFAULT_FAQ, DEFAULT_FINAL_CTA, DEFAULT_HERO, DEFAULT_OWNER_STORY, DEFAULT_PROCESS, DEFAULT_PROJECT_STORIES, DEFAULT_SERVICE_AREAS, DEFAULT_SERVICES, DEFAULT_WHY } from '../content/defaults.js';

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
  heroSecondaryCtaLabel,
  formHeading, formSubheading,
  ownerStory,
  projectStories,
  process,
  services,
  whyChooseUs,
  serviceAreas,
  faq,
  finalCta,
  seo
}`;

/* Unpublished copy, for `npm run dev` only: `npm run draft` saves the current
   Sanity draft to site/.draft.json. Builds never read it. Delete the file to
   go back to the published document. */
const DRAFT_FILE = '.draft.json';

function readDraft() {
  if (!import.meta.env.DEV || !existsSync(DRAFT_FILE)) return null;
  return JSON.parse(readFileSync(DRAFT_FILE, 'utf8'));
}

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
  const draft = readDraft();
  if (draft) return withFallbacks(draft);
  if (!client) return withFallbacks(null);
  try {
    return withFallbacks(await client.fetch(HOME_PAGE_QUERY));
  } catch (error) {
    console.warn('[sanity] homePage fetch failed, using fallback copy:', error.message);
    return withFallbacks(null);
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
  for (const key of ['formHeading', 'formSubheading', 'seo']) merged[key] = doc?.[key] ?? null;
  merged.ownerStory = withDefaults(doc?.ownerStory, DEFAULT_OWNER_STORY);
  merged.projectStories = withDefaults(doc?.projectStories, DEFAULT_PROJECT_STORIES);
  merged.process = withDefaults(doc?.process, DEFAULT_PROCESS);
  merged.services = withDefaults(doc?.services, DEFAULT_SERVICES);
  merged.whyChooseUs = withDefaults(doc?.whyChooseUs, DEFAULT_WHY);
  merged.serviceAreas = withDefaults(doc?.serviceAreas, DEFAULT_SERVICE_AREAS);
  merged.faq = withDefaults(doc?.faq, DEFAULT_FAQ);
  merged.finalCta = withDefaults(doc?.finalCta, DEFAULT_FINAL_CTA);
  return merged;
}

/* The same for a section: blank or empty fields keep their default. */
function withDefaults(section, defaults) {
  const filled = Object.entries(section ?? {}).filter(([, value]) => value?.length);
  return { ...defaults, ...Object.fromEntries(filled) };
}
