// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy split: sort the digits and deal them alternately into two numbers.

const SIMILAR = [
  { number: 1362, title: 'Closest Divisors', relation: 'similar_to', pattern: 'split a value into two near-equal parts' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `def min_split_sum(num):
    digits = sorted(str(num))
    a = b = ""
    for i, d in enumerate(digits):
        if i % 2 == 0:
            a += d       # alternate digits go to each number
        else:
            b += d
    return int(a or 0) + int(b or 0)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted alternating split',
  templateName: 'sorted-digit-deal',
  title: 'Split with minimum sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of parts', text: 'Deal the sorted digits into more groups in round-robin order.' },
    { name: 'Leading zeros', text: 'Allow leading zeros in each part, which the int conversion already handles.' },
  ],
  patterns: [
    { name: 'Sort then deal', text: 'Giving each part the smallest and next smallest digits keeps the sums low.' },
    { name: 'Alternate positions', text: 'Assign by index parity so the digits spread evenly.' },
  ],
};
