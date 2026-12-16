// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a DP over positions, current maximum and cost used so far.

const SIMILAR = [
  { number: 1155, title: 'Number of Dice Rolls With Target Sum', relation: 'similar_to', pattern: 'count ways with a running state dimension and a modulo' },
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'grid-shaped DP where each cell sums its predecessors' },
];

const CODE = `def num_of_arrays(n, m, k):
    MOD = 10**9 + 7
    # dp[v][c] = ways for the prefix with current max v and c search cost
    dp = [[0] * (k + 1) for _ in range(m + 1)]
    for v in range(1, m + 1):
        dp[v][1] = 1
    for _ in range(n - 1):
        new = [[0] * (k + 1) for _ in range(m + 1)]
        prefix = [[0] * (k + 1) for _ in range(m + 1)]
        for v in range(1, m + 1):
            for c in range(k + 1):
                prefix[v][c] = (prefix[v - 1][c] + dp[v][c]) % MOD
        for v in range(1, m + 1):
            for c in range(1, k + 1):
                new[v][c] = (v * dp[v][c] + prefix[v - 1][c - 1]) % MOD
        dp = new
    return sum(dp[v][k] for v in range(1, m + 1)) % MOD
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Position, maximum and cost state',
  templateName: 'dp-max-and-cost',
  title: 'Count arrays with an exact number of search costs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Extra counter', text: 'Add one more dimension, such as a count of picks, and carry it through each transition.' },
    { name: 'Value range', text: 'Change the upper value bound; the prefix sums keep the cost of each transition constant.' },
    { name: 'Modulus', text: 'Apply the modulus after every addition and multiplication to keep numbers small.' },
  ],
  patterns: [
    { name: 'Staying or rising', text: 'Either the new element keeps the maximum, weighted by its choices, or it raises the maximum and adds one cost.' },
    { name: 'Prefix sums for transitions', text: 'A running sum over smaller maxima turns the transition into one pass per layer.' },
    { name: 'Answer from the last layer', text: 'Sum the states whose cost equals the target after the last element.' },
  ],
};
