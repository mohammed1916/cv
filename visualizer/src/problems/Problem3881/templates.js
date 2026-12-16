// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a DP over positions with a count of the people visible so far, adding one state per choice.

const SIMILAR = [
  { number: 1388, title: 'Pizza With 3n Slices', relation: 'similar_to', pattern: 'a DP over positions with a count state and a choice at each step' },
];

const CODE = `MOD = 10**9 + 7

def direction_assignments(n, k):
    # dp[j] = ways after the current position with j people visible
    dp = [0] * (k + 1)
    dp[0] = 1
    for _ in range(n):
        nxt = [0] * (k + 1)
        for j in range(k + 1):
            if dp[j] == 0:
                continue
            nxt[j] = (nxt[j] + dp[j]) % MOD
            if j + 1 <= k:
                nxt[j + 1] = (nxt[j + 1] + dp[j]) % MOD
        dp = nxt
    return dp[k]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count state per position',
  templateName: 'count-state-dp',
  title: 'Direction assignments with exactly K visible people',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Visibility rule', text: 'Change the count update to the visibility rule in the statement.' },
    { name: 'Choices', text: 'Add or remove choices per position as the statement allows.' },
  ],
  patterns: [
    { name: 'Count state', text: 'The DP keeps how many people are visible so far.' },
    { name: 'Modular count', text: 'Counts are kept modulo the required prime.' },
  ],
};
