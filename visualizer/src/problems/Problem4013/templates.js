// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix-score count: store earlier prefix scores and count how many match the current score.

const SIMILAR = [
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'count earlier prefixes that match' },
  { number: 2845, title: 'Count of Interesting Subarrays', relation: 'similar_to', pattern: 'count earlier prefixes by a remainder' },
];

const CODE = `from collections import Counter

def count_even_odd_ratio(nums, a, b):
    seen = Counter({0: 1})
    score = 0
    total = 0
    for x in nums:
        score += a if x % 2 == 0 else -b
        total += seen[score]
        seen[score] += 1
    return total
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Count matching prefix scores',
  templateName: 'prefix-score-count',
  title: 'Count subarrays with even odd ratio',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score weights', text: 'Change the weight given to even and odd values.' },
    { name: 'Target', text: 'Count prefixes that match a different target score.' },
    { name: 'Remainder', text: 'Store scores by remainder when the condition is modular.' },
  ],
  patterns: [
    { name: 'Prefix map', text: 'Count earlier prefixes that match the current score.' },
    { name: 'Seed', text: 'Start with an empty prefix so subarrays from the front count.' },
    { name: 'One pass', text: 'Update the map as the scan moves right.' },
  ],
};
