// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the runs of equal values in a sorted array you can only query one position at a time. Binary search finds each run boundary.

const SIMILAR = [
  { number: 34, title: 'Find First and Last Position of Element in Sorted Array', relation: 'similar_to', pattern: 'binary search for a boundary' },
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'binary search with a lower bound' },
  { number: 162, title: 'Find Peak Element', relation: 'similar_to', pattern: 'binary search on a predicate' },
];

const CODE = `blocks = 0
i = 0
while i < n:
    value = query(i)
    j = first_index_with_different_value(i, n, value)   # binary search the run end
    blocks += 1
    i = j
return blocks
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search for run boundaries',
  templateName: 'run-boundary-search',
  title: 'Number of Equal Numbers Blocks',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query limit', text: 'Each query reads one position only.' },
    { name: 'Run count', text: 'Each run is one block.' },
    { name: 'Sorted input', text: 'Equal values sit together, so binary search works.' },
  ],
  patterns: [
    { name: 'Run boundary', text: 'The end of a run is the first position with a new value.' },
    { name: 'Binary search', text: 'Each boundary costs a logarithmic number of queries.' },
    { name: 'Jump by run', text: 'Skip the whole run after it is counted.' },
  ],
};
