// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count how often each position is requested, then pair the largest values with the largest counts.

const SIMILAR = [
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'difference array of range updates' },
  { number: 1109, title: 'Corporate Flight Bookings', relation: 'similar_to', pattern: 'difference array then prefix sums' },
  { number: 2251, title: 'Number of Flowers in Full Bloom', relation: 'similar_to', pattern: 'sorted events and counting' },
];

const CODE = `diff = [0] * (n + 1)
for l, r in requests:
    diff[l] += 1
    diff[r + 1] -= 1
counts = prefix_sums(diff)[:n]
nums.sort()
counts.sort()
return sum(a * b for a, b in zip(nums, counts))
`;

export const template = {
  category: 'Array',
  pattern: 'Difference array, then pair sorted values',
  templateName: 'difference-array-pairing',
  title: 'Maximum Sum Obtained of Any Permutation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range size', text: 'Many short ranges still cost O(n) with a difference array.' },
    { name: 'Value bounds', text: 'Large sums may need a modulus when the problem asks for one.' },
    { name: 'Ties', text: 'Equal counts can be paired in any order without changing the total.' },
  ],
  patterns: [
    { name: 'Count coverage', text: 'Add +1 at the start and -1 after the end, then prefix sum.' },
    { name: 'Greedy pairing', text: 'The largest value meets the largest count.' },
    { name: 'Exchange argument', text: 'Sorted pairing cannot be beaten by any other pairing.' },
  ],
};
