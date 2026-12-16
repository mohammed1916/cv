// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Map each letter to a keypad weight. Count substrings whose weight sum divides evenly by their length, one average at a time.

const SIMILAR = [
  { number: 2261, title: 'K Divisible Elements Subarrays', relation: 'similar_to', pattern: 'count subarrays by a divisibility rule' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix sums with a hash map' },
  { number: 523, title: 'Continuous Subarray Sum', relation: 'similar_to', pattern: 'prefix remainders' },
];

const CODE = `weight = {ch: keypad_weight(ch) for ch in 'abcdefghijklmnopqrstuvwxyz'}
count = 0
for start in range(len(s)):
    total = 0
    for end in range(start, len(s)):
        total += weight[s[end]]
        length = end - start + 1
        if total % length == 0: count += 1
return count
`;

export const template = {
  category: 'Hash Table',
  pattern: 'Weight sums and divisibility by length',
  templateName: 'weight-divisible-count',
  title: 'Number of Divisible Substrings',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Keypad weight', text: 'Change the weight table to change the rule.' },
    { name: 'Length', text: 'Each substring is tested by its own length.' },
    { name: 'Large input', text: 'Prefix sums can speed up the scan.' },
  ],
  patterns: [
    { name: 'Weight sums', text: 'Each letter contributes its weight.' },
    { name: 'Divisible by length', text: 'Substring average must be whole.' },
    { name: 'Prefix option', text: 'Prefix sums reduce repeated additions.' },
  ],
};
