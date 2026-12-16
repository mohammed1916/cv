// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the frequency-of-frequency count: a value counts when its number of occurrences appears exactly once.

const SIMILAR = [
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'count how often each count occurs' },
  { number: 1748, title: 'Sum of Unique Elements', relation: 'similar_to', pattern: 'count occurrences and test uniqueness' },
];

const CODE = `from collections import Counter

def count_single_block_integers(nums):
    freq = Counter(nums)
    block_count = Counter(freq.values())
    return sum(1 for v in freq if block_count[freq[v]] == 1)
`;

export const template = {
  category: 'Hashing',
  pattern: 'Frequency of frequencies',
  templateName: 'frequency-of-frequency',
  title: 'Count integers appearing in a single block',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Block', text: 'Change how a block of occurrences is defined.' },
    { name: 'Output', text: 'Return the values instead of the count when the task asks for them.' },
    { name: 'Range', text: 'Count only values within a range when the task restricts them.' },
  ],
  patterns: [
    { name: 'Two counters', text: 'One counter per value and one per frequency.' },
    { name: 'Unique frequency', text: 'A frequency that occurs once identifies the value.' },
    { name: 'Linear', text: 'Two passes over the counts are enough.' },
  ],
};
