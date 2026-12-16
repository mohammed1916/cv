// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compute distinct counts for every prefix and suffix, then subtract them at each index.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'hash set of seen values' },
  { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'set membership in one pass' },
  { number: 2032, title: 'Value Appears in at Least Two of Three Arrays', relation: 'similar_to', pattern: 'set counts' },
];

const CODE = `prefix = [0] * n
seen = set()
for i in range(n):
    seen.add(nums[i]); prefix[i] = len(seen)
suffix_seen = set()
for i in range(n - 1, -1, -1):
    suffix_seen.add(nums[i])
    # diff[i] = prefix[i] - distinct in nums[i+1:]
`;

export const template = {
  category: 'Array',
  pattern: 'Prefix and suffix distinct counts',
  templateName: 'prefix-suffix-distinct',
  title: 'Find the Distinct Difference Array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Index range', text: 'Prefix ends at i; suffix starts at i + 1.' },
    { name: 'Repeats', text: 'Duplicates only count once.' },
    { name: 'Length one', text: 'A single value has no suffix.' },
  ],
  patterns: [
    { name: 'Two sweeps', text: 'One pass builds prefix counts, one builds suffix counts.' },
    { name: 'Set counts', text: 'A set counts distinct values.' },
    { name: 'Subtraction', text: 'Each answer is prefix minus suffix.' },
  ],
};
