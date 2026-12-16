// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a count check: the array is good when its maximum appears exactly twice and the values match the expected shape.

const SIMILAR = [
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'compare the multiset of values with what is expected' },
  { number: 287, title: 'Find the Duplicate Number', relation: 'similar_to', pattern: 'check which value repeats in a range-limited array' },
];

const CODE = `from collections import Counter

def isGood(nums):
    n = len(nums) - 1
    if n < 1:
        return False
    expected = Counter(list(range(1, n)) + [n, n])
    return Counter(nums) == expected
`;

export const template = {
  category: 'Arrays',
  pattern: 'Compare multisets',
  templateName: 'multiset-compare',
  title: 'Check if array is good',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Expected values', text: 'Change the expected multiset when the good shape is different.' },
    { name: 'Length check', text: 'Reject short inputs before building the expected counts.' },
  ],
  patterns: [
    { name: 'Compare counts', text: 'Two arrays match when they contain the same values with the same counts.' },
    { name: 'Build the target', text: 'Construct the expected multiset from the problem rule.' },
  ],
};
