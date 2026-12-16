// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Neighbours with equal set bit counts form free-swapping runs; each run must not start below the previous run maximum.

const SIMILAR = [
  { number: 2908, title: 'Minimum Sum of Mountain Triplets I', relation: 'similar_to', pattern: 'greedy checks over neighbours' },
  { number: 75, title: 'Sort Colors', relation: 'similar_to', pattern: 'partition values by a key' },
  { number: 2161, title: 'Partition Array According to Given Pivot', relation: 'similar_to', pattern: 'group values by a rule' },
];

const CODE = `runs = group_consecutive_by(nums, key=lambda x: bin(x).count("1"))
prev_max = -inf
for run in runs:
    if min(run) < prev_max: return False
    prev_max = max(run)
return True
`;

export const template = {
  category: 'Array',
  pattern: 'Runs of equal set bits, swap inside runs',
  templateName: 'bit-runs-sortable',
  title: 'Find if Array Can Be Sorted',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bit key', text: 'The grouping key is the set-bit count.' },
    { name: 'Adjacent only', text: 'Swaps happen only between neighbours.' },
    { name: 'Single run', text: 'One run is sorted by sorting inside it.' },
  ],
  patterns: [
    { name: 'Free swaps inside runs', text: 'Equal-count neighbours can swap freely.' },
    { name: 'Run maximum', text: 'Each run must start above the previous run’s maximum.' },
    { name: 'Single pass', text: 'Compare run boundaries in one scan.' },
  ],
};
