// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans the array once and returns the first value that is even and appears exactly once.

const SIMILAR = [
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'count occurrences, then scan in order for the first count of one' },
];

const CODE = `from collections import Counter

def first_unique_even(nums):
    count = Counter(nums)
    for x in nums:
        if x % 2 == 0 and count[x] == 1:
            return x
    return -1
`;

export const template = {
  category: 'Hashing',
  pattern: 'First value with count one',
  templateName: 'first-unique-filter',
  title: 'First unique even element',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Filter', text: 'Change the even test to the filter in the statement.' },
    { name: 'Missing answer', text: 'Return the sentinel the statement uses when nothing qualifies.' },
  ],
  patterns: [
    { name: 'Count then scan', text: 'Counting first lets one ordered scan answer the question.' },
    { name: 'Original order', text: 'The scan follows the input order, so the first match is correct.' },
  ],
};
