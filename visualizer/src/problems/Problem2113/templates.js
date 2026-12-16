// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the repeating period, reduce each query time modulo it, then read the element at that state.

const SIMILAR = [
  { number: 189, title: 'Rotate Array', relation: 'similar_to', pattern: 'index arithmetic on a cycle' },
  { number: 26, title: 'Remove Duplicates from Sorted Array', relation: 'similar_to', pattern: 'rewrite positions in place' },
  { number: 27, title: 'Remove Element', relation: 'similar_to', pattern: 'rewrite positions in place' },
];

const CODE = `cycle = 2 * len(nums)                 # remove then restore: one full period
for query in queries:
    t = query.second % cycle
    value = state_at(nums, t)           # read the index the query asks for
`;

export const template = {
  category: 'Array',
  pattern: 'Cycle arithmetic on a repeating pattern',
  templateName: 'cycle-index-arithmetic',
  title: 'Elements in Array After Removing and Replacing Elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Period', text: 'Find the period first, then reduce every time with a remainder.' },
    { name: 'Query index', text: 'Map the asked index into the state array.' },
    { name: 'Empty result', text: 'When nothing is left, report the sentinel from the rule.' },
  ],
  patterns: [
    { name: 'Modular time', text: 'Only the remainder matters after a full period.' },
    { name: 'Simulate once', text: 'Build the state for one period, then reuse it.' },
    { name: 'Index check', text: 'Confirm the index is inside the current length.' },
  ],
};
