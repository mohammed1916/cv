// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a product over segments: each run between two 1s gives a number of places to cut.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'count valid combinations with a single pass' },
  { number: 1915, title: 'Number of Wonderful Substrings', relation: 'similar_to', pattern: 'count valid pieces with running prefix counts' },
];

const CODE = `def goodSplits(nums):
    MOD = 10**9 + 7
    ones = [i for i, x in enumerate(nums) if x == 1]
    if not ones:
        return 0
    ways = 1
    for a, b in zip(ones, ones[1:]):
        ways = ways * (b - a) % MOD   # each gap between two ones offers that many cuts
    return ways
`;

export const template = {
  category: 'Math',
  pattern: 'Product of gaps',
  templateName: 'product-of-segment-gaps',
  title: 'Ways to split array into good subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Marker value', text: 'Change the marker value that ends each segment.' },
    { name: 'No markers', text: 'Return zero when there is no marker in the array.' },
  ],
  patterns: [
    { name: 'Independent gaps', text: 'Each gap between markers is chosen separately, so the counts multiply.' },
    { name: 'Modular product', text: 'Keep the running product modulo the required prime.' },
  ],
};
