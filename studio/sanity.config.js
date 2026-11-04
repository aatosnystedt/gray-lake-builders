/* Standalone Studio: `npm run dev` in studio/ for local editing,
   `npm run deploy` to publish it to <name>.sanity.studio. */

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';

import { schema } from './schemaTypes';
import { structure } from './structure';

export default defineConfig({
  name: 'gray-lake-builders',
  title: 'Gray Lake Builders',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  schema,
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: '2024-10-01' })],
  document: {
    // a singleton has no "duplicate" or "delete" -- there is only ever one
    actions: (prev, { schemaType }) =>
      schemaType === 'homePage'
        ? prev.filter(({ action }) => ['publish', 'discardChanges', 'restore'].includes(action))
        : prev,
  },
});
