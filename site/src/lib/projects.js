/* Project photos, matched to a project by the last part of its URL:
   /project-stories/breckenridge-spa-bathroom -> breckenridge-spa-bathroom.jpg

   TEMPORARY until Martin sends the real ones: evergreen-main-level-basement and
   breckenridge-whole-home show another house from the current site. */
const files = import.meta.glob('../assets/projects/*.{jpg,jpeg,png,webp}', { eager: true });
const photos = new Map(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop().replace(/\.\w+$/, ''), mod.default])
);

export const projectPhoto = (href = '') => photos.get(href.split('/').filter(Boolean).pop());
