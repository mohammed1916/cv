// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a set of values still waiting for a partner, pairs each repeat it meets, and reports pairs and leftovers.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a hash set or map answers the partner question in one pass' },
  { number: 442, title: 'Find All Duplicates in an Array', relation: 'similar_to', pattern: 'track seen values to find repeats' },
];

const CODE = `function numberOfPairs(nums) {
  const waiting = new Set()
  let pairs = 0
  for (const v of nums) {
    if (waiting.has(v)) {
      waiting.delete(v)
      pairs++
    } else {
      waiting.add(v)
    }
  }
  return [pairs, waiting.size]
}`;

export const template = {
  category: 'Hash Table',
  pattern: 'Pair values with a waiting set',
  templateName: 'waiting-set-pairs',
  title: 'Maximum number of pairs in array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Output', text: 'Return the pair count and the leftover count as two numbers.' },
    { name: 'Triples', text: 'For groups of three, a count map with division by three replaces the set.' },
    { name: 'Empty input', text: 'With no values, both results are zero.' },
  ],
  patterns: [
    { name: 'Toggle membership', text: 'A value is added when unseen and removed when it finds its partner.' },
    { name: 'Leftover size', text: 'Whatever remains waiting is the unpaired count.' },
    { name: 'One pass', text: 'The whole array is read once with constant work per value.' },
  ],
};
