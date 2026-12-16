// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Keep a running XOR; every earlier prefix with the same value starts a beautiful subarray.

const SIMILAR = [
  { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'similar_to', pattern: 'prefix counts of a running value' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix sums with a hash map' },
  { number: 1442, title: 'Count Triplets That Can Form Two Arrays of Equal XOR', relation: 'similar_to', pattern: 'prefix XOR matches' },
];

const CODE = `seen = Counter({0: 1})                 # prefix XOR 0 before the array starts
prefix = 0
total = 0
for x in nums:
    prefix ^= x
    total += seen[prefix]
    seen[prefix] += 1
return total
`;

export const template = {
  category: 'Array',
  pattern: 'Prefix XOR counts',
  templateName: 'prefix-xor-count',
  title: 'Count the Number of Beautiful Subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair counting', text: 'Each equal prefix pair is one beautiful subarray.' },
    { name: 'Zero start', text: 'The empty prefix is counted at the start.' },
    { name: 'Large values', text: 'Hash keys handle values of any size.' },
  ],
  patterns: [
    { name: 'Equal prefixes', text: 'Two equal prefix XORs mean the middle XORs to zero.' },
    { name: 'Running count', text: 'Count matches as you scan once.' },
    { name: 'One pass', text: 'Each element is read once.' },
  ],
};
