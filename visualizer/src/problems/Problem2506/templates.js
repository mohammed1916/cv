// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keys each word by its set of letters, sorted, and counts pairs that share a key.

const SIMILAR = [
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'a canonical key groups equal words' },
  { number: 2273, title: 'Find Resultant Array After Removing Anagrams', relation: 'similar_to', pattern: 'sorted letters as a key' },
];

const CODE = `function similarPairs(words) {
  const keyOf = word => [...new Set(word)].sort().join('')
  const counts = new Map()
  let pairs = 0
  for (const w of words) {
    const key = keyOf(w)
    pairs += counts.get(key) ?? 0
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  return pairs
}`;

export const template = {
  category: 'String',
  pattern: 'Key by letter set',
  templateName: 'letter-set-key-pairs',
  title: 'Count pairs of similar strings',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Letter set', text: 'Words with the same letters in any count are similar, so duplicates are removed first.' },
    { name: 'Pair order', text: 'Each unordered pair is counted once, as a word meets earlier words.' },
    { name: 'Single word', text: 'A word alone has no pair.' },
  ],
  patterns: [
    { name: 'Canonical key', text: 'The sorted set of letters is the same for similar words.' },
    { name: 'Count before adding', text: 'Each word pairs with the earlier words sharing its key.' },
    { name: 'One pass', text: 'Pairs are counted while reading the words once.' },
  ],
};
