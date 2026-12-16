// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template turns each word into a signature of consecutive letter differences, then finds the one signature that appears once.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a map of seen keys finds the odd one' },
  { number: 2506, title: 'Count Pairs Of Similar Strings', relation: 'similar_to', pattern: 'a key per word, then count matches' },
];

const CODE = `function oddString(words) {
  const keyOf = word => Array.from({ length: word.length - 1 }, (_, i) => word.charCodeAt(i + 1) - word.charCodeAt(i)).join(',')
  const counts = new Map()
  for (const w of words) counts.set(keyOf(w), (counts.get(keyOf(w)) ?? 0) + 1)
  for (const w of words) if (counts.get(keyOf(w)) === 1) return w
  return null
}`;

export const template = {
  category: 'Hash Table',
  pattern: 'Signature by letter differences',
  templateName: 'difference-signature-odd',
  title: 'Odd string difference',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Signature', text: 'Each word is keyed by the differences between neighbouring letters, so shifting a word keeps its key.' },
    { name: 'Word length', text: 'All words share one length in this problem, so each key has the same number of parts.' },
    { name: 'Output', text: 'The one word whose key is unique is returned.' },
  ],
  patterns: [
    { name: 'Shift-invariant key', text: 'Adding a constant to every letter keeps the differences the same.' },
    { name: 'Count keys', text: 'A map counts how many words share each key.' },
    { name: 'Find the singleton', text: 'The answer is the word whose key appears exactly once.' },
  ],
};
