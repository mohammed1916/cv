// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tries each cap value, caps every element with it, and runs a subset-sum table to see whether k is reachable.

const SIMILAR = [
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'subset-sum table over the values' },
  { number: 494, title: 'Target Sum', relation: 'similar_to', pattern: 'count or test subset sums that reach a target' },
];

const CODE = `def subsequence_sum_after_capping(nums, k):
    best = -1
    for cap in sorted(set(nums)):        # each candidate cap
        capped = [min(x, cap) for x in nums]
        reach = [False] * (k + 1)
        reach[0] = True
        for x in capped:
            for s in range(k, x - 1, -1):    # 0/1 subset sum, backwards
                if reach[s - x]:
                    reach[s] = True
        if reach[k]:
            best = cap
            break
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Cap candidates, then subset sum',
  templateName: 'cap-then-subset-sum',
  title: 'Subsequence sum after capping elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cap search', text: 'Search caps in the other order, or binary search when the test is monotone.' },
    { name: 'Target', text: 'Change the target k or count the subsequences instead of testing one.' },
  ],
  patterns: [
    { name: 'Cap first', text: 'Each cap fixes the values, so the subset test runs on the capped list.' },
    { name: 'Backward table', text: 'Iterating sums downwards stops a value being used twice.' },
  ],
};
