// Narration-driven focus: a beat declares which words in its narration stand for which parts of the state
// (terms: { hamsters: ['hamster', 'hamsters'], buckets: ['bucket', 'buckets'] }). Whatever the sentence names is
// highlighted in the caption and in the visual, so the viewer sees the thing being described.
// Pure JS so node tests can import it.

const escape = word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Longest words first, so "buckets" wins over "bucket" when both are listed.
function termRegex(terms) {
  const words = Object.values(terms).flat().sort((a, b) => b.length - a.length);
  if (!words.length) return null;
  return new RegExp(`\\b(${words.map(escape).join('|')})\\b`, 'gi');
}

function keyOf(terms, word) {
  const lower = word.toLowerCase();
  return Object.keys(terms).find(key => terms[key].some(term => term.toLowerCase() === lower)) ?? null;
}

// Which focus keys the narration mentions, in the order of terms.
export function mentionedFocus(text, terms = {}) {
  const regex = termRegex(terms);
  if (!regex || !text) return [];
  const found = new Set();
  for (const match of text.matchAll(regex)) found.add(keyOf(terms, match[0]));
  return Object.keys(terms).filter(key => found.has(key));
}

// Split narration into plain and highlighted segments: [{ text, key }] where key is null for plain text.
export function splitNarration(text, terms = {}) {
  const regex = termRegex(terms);
  if (!regex || !text) return [{ text: text ?? '', key: null }];
  const segments = [];
  let last = 0;
  for (const match of text.matchAll(regex)) {
    if (match.index > last) segments.push({ text: text.slice(last, match.index), key: null });
    segments.push({ text: match[0], key: keyOf(terms, match[0]) });
    last = match.index + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last), key: null });
  return segments;
}

// Indices that differ between two sets (what this step changed). Used for the i → i+1 animation.
export function changedIndices(before, after) {
  const prior = new Set(before);
  return after.filter(index => !prior.has(index));
}
