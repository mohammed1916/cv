// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a word unless it is an anagram of the last kept word, using a sorted-letter key.

const SIMILAR = [
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'sorted letters as a key for equal multisets' },
  { number: 49, title: 'Group Anagrams', relation: 'similar_to', pattern: 'a sorted-letter key groups anagrams together' },
];

const CODE = `function removeAnagrams(words) {
  const key = w => [...w].sort().join('')
  const kept = [words[0]]
  for (let i = 1; i < words.length; i++) {
    if (key(words[i]) !== key(kept[kept.length - 1])) kept.push(words[i])
  }
  return kept
}`;

export const template = {
  category: 'String',
  pattern: 'Compare with the last kept item',
  templateName: 'sorted-key-last-kept',
  title: 'Find resultant array after removing anagrams',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Compare with last kept', text: 'Only the most recent kept word is compared, so an earlier anagram does not block a later one.' },
    { name: 'Key choice', text: 'Sorting the letters gives equal keys exactly for anagrams.' },
    { name: 'Single word', text: 'The first word is always kept, so a list of one is its own answer.' },
  ],
  patterns: [
    { name: 'Canonical key', text: 'Two words are anagrams when their sorted letters are equal.' },
    { name: 'Greedy removal', text: 'Each word is judged once against the last kept word.' },
    { name: 'Order preserved', text: 'Kept words appear in their original order.' },
  ],
};
