/* Reviewer photos keyed by file name, e.g. "lisa-k-read". */
const files = import.meta.glob('../assets/reviewers/*.{jpg,jpeg,png,webp}', { eager: true });
const photos = new Map(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop().replace(/\.\w+$/, ''), mod.default])
);
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const reviewerPhoto = (name) => photos.get(slug(name));

/* "Lisa K Read" -> "Lisa R.", "J M" -> "J. M.", a single name or a
   business ("Freshen Interiors & Design") stays as is. */
export function displayName(name) {
  if (name.includes('&')) return name;
  const parts = name.trim().split(/\s+/);
  const first = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
  if (parts.length === 1) return first;
  const initial = parts[parts.length - 1].charAt(0).toUpperCase() + '.';
  return `${first.length === 1 ? first + '.' : first} ${initial}`;
}

export const postedOn = (date) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
