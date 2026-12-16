// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts each value once, then adds every occurrence of the values whose count is a multiple of k.

const SIMILAR = [
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'frequency table, then a test on the counts' },
  { number: 1365, title: 'How Many Numbers Are Smaller Than the Current Number', relation: 'similar_to', pattern: 'counts of values drive the answer' },
];

const CODE = `from collections import Counter

def sum_by_frequency_divisible(nums, k):
    counts = Counter(nums)               # each value counted once
    return sum(v * c for v, c in counts.items() if c % k == 0)
`;

export const template = {
  category: 'Hash Map',
  pattern: 'Count once, then weight by count',
  templateName: 'count-weight-sum',
  title: 'Sum of elements with frequency divisible by K',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Test', text: 'Change the count test when the rule is a different condition on the frequency.' },
    { name: 'Weight', text: 'Change the weight when the sum is taken over counts rather than values.' },
  ],
  patterns: [
    { name: 'Frequency first', text: 'Each value is judged by its total count, so one pass counts it.' },
    { name: 'Weighted sum', text: 'Multiplying the value by its count adds every occurrence at once.' },
  ],
};
