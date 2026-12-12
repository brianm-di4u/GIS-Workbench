// Display text only, never HTML. Bound work before scanning, including for incomplete service
// replies. Keep the text of links and skip style/script bodies without loading a document.
export function markupText(value, limit = 4096) {
  const source = String(value).slice(0, limit);
  const tags = /<!--.*?-->|<\?.*?\?>|<!\[CDATA\[.*?\]\]>|<!doctype\s[^<>]*>|<(\/?)([a-z][\w:-]*)(?=[\s/>])(?:[^<>"']|"[^"]*"|'[^']*')*>/gis;
  let plain = '', hidden = '', at = 0;
  for (const match of source.matchAll(tags)) {
    const name = match[2]?.toLowerCase();
    if (hidden) {
      if (!match[1] || name !== hidden) continue;
      hidden = '';
    } else {
      plain += source.slice(at, match.index) + ' ';
      if (!match[1] && (name === 'script' || name === 'style') && !match[0].endsWith('/>')) hidden = name;
    }
    at = match.index + match[0].length;
  }
  if (!hidden) plain += source.slice(at);
  return plain.replaceAll('<', '‹').replaceAll('>', '›').replace(/[ \t]+/g, ' ').trim();
}
