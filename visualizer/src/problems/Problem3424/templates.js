// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is matching two sorted lists by a greedy choice between paying per element or a flat cost.

const SIMILAR = [
  { number: 2449, title: 'Minimum Number of Operations to Make Arrays Similar', relation: 'similar_to', pattern: 'sort both arrays and pair values in order' },
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'sort both lists and match in order' },
];

const CODE = `def min_cost_to_match(arr, brr, k):
    # Option A: change elements one by one, paying the absolute difference.
    direct = sum(abs(a - b) for a, b in zip(arr, brr))
    # Option B: sort a copy of arr and pay k once to reorder, then match in order.
    ordered = sum(abs(a - b) for a, b in zip(sorted(arr), sorted(brr)))
    return min(direct, ordered + k)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sort or pay a flat cost',
  templateName: 'sort-or-flat-cost',
  title: 'Cheapest way to match two arrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Flat cost', text: 'Change the reorder cost term to match the rule for splitting and rearranging.' },
    { name: 'Per-step cost', text: 'Change the absolute difference if each change has a different price.' },
    { name: 'Segments', text: 'Split into contiguous blocks when reordering is only allowed inside a block.' },
  ],
  patterns: [
    { name: 'Two options', text: 'Compare the cheapest direct plan with the cheapest reordered plan.' },
    { name: 'Sorted matching', text: 'Matching sorted values in order minimizes total absolute difference.' },
  ],
};
