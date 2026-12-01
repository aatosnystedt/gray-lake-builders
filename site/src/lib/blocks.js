/* Sanity rich text to HTML: paragraphs with bold and links, nothing else. */
const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function blockToHtml(block, linkClass = 'text-link') {
  const links = new Map((block.markDefs ?? []).filter((m) => m._type === 'link').map((m) => [m._key, m.href ?? '']));
  return (block.children ?? []).map(({ text = '', marks = [] }) => {
    let html = escape(text);
    if (marks.includes('strong')) html = `<strong>${html}</strong>`;
    const href = marks.map((m) => links.get(m)).find(Boolean);
    if (href && /^(\/|#|https?:|tel:|mailto:)/.test(href)) html = `<a class="${linkClass}" href="${escape(href)}">${html}</a>`;
    return html;
  }).join('');
}
