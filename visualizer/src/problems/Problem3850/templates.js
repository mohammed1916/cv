// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts paths over the reachable values with a DP that builds each value from the one before.

const SIMILAR = [
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'count sequences by adding the ways from each previous step' },
];

const CODE = `MOD = 10**9 + 7

def count_sequences_to_k(k, steps):
    dp = [0] * (k + 1)
    dp[0] = 1
    for v in range(1, k + 1):
        for s in steps:
            if v - s >= 0:
                dp[v] = (dp[v] + dp[v - s]) % MOD
    return dp[k]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count sequences by last step',
  templateName: 'count-sequences-dp',
  title: 'Count sequences to K',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Steps', text: 'Change the allowed step set to the one in the statement.' },
    { name: 'Order', text: 'Swap the loops if the statement distinguishes the order of steps.' },
  ],
  patterns: [
    { name: 'Step DP', text: 'Each target value adds the counts from every allowed previous value.' },
    { name: 'Modular count', text: 'Keep counts modulo the required prime.' },
  ],
};
