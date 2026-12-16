// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a row-by-row prefix DP: best total using j blocks within the first i items.

const SIMILAR = [
  { number: 1043, title: 'Partition Array for Maximum Sum', relation: 'similar_to', pattern: 'DP over the prefix with a block length limit' },
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'split a prefix into a fixed number of blocks' },
];

const CODE = `def max_sum_k_blocks(nums, k, m):
    n = len(nums)
    NEG = float("-inf")
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    # best[j][i]: best total using j blocks inside the first i items
    best = [[NEG] * (n + 1) for _ in range(k + 1)]
    for i in range(n + 1):
        best[0][i] = 0
    for j in range(1, k + 1):
        for i in range(1, n + 1):
            best[j][i] = best[j][i - 1]
            for start in range(0, i - m + 1):
                if best[j - 1][start] > NEG:
                    cand = best[j - 1][start] + prefix[i] - prefix[start]
                    best[j][i] = max(best[j][i], cand)
    return best[k][n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix DP over block counts',
  templateName: 'prefix-block-dp',
  title: 'Best total from k blocks of at least m items',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Block count', text: 'Change k for a different number of blocks.' },
    { name: 'Minimum length', text: 'Change m for a different minimum block size.' },
    { name: 'Objective', text: 'Use min instead of max when the goal is the smallest total.' },
  ],
  patterns: [
    { name: 'Layered DP', text: 'Each layer adds one block to the best of the previous layer.' },
    { name: 'Prefix sums', text: 'Prefix sums make each block total a constant-time difference.' },
  ],
};
