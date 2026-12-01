/* Service photos, matched to a service by the last part of its URL:
   /kitchen-remodeling -> kitchen-remodeling.jpg

   TEMPORARY until Martin sends the real ones: home-additions shows a finished
   room from the current site; deck-construction, garage-construction and
   custom-homes are crops of the stock hero photo. None of those four is the
   work its card names. */
const files = import.meta.glob('../assets/services/*.{jpg,jpeg,png,webp}', { eager: true });
const photos = new Map(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop().replace(/\.\w+$/, ''), mod.default])
);

export const servicePhoto = (href = '') => photos.get(href.split('/').filter(Boolean).pop());
