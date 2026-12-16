// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts ways with a DP over the number of sheets used so far.

const SIMILAR = [
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'count ways by adding the choices for each step' },
  { number: 91, title: 'Decode Ways', relation: 'similar_to', pattern: 'count arrangements by summing earlier counts' },
];

const CODE = `MOD = 10**9 + 7

def ways_to_paint(n, k):
    # dp[j] = ways to paint the first i sheets using exactly j groups
    dp = [1] + [0] * k
    for _ in range(n):
        nxt = [0] * (k + 1)
        for j in range(1, k + 1):
            nxt[j] = (dp[j - 1] + j * dp[j]) % MOD
        dp = nxt
    return dp[k]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count ways by group count',
  templateName: 'count-ways-dp',
  title: 'Number of ways to paint sheets',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Colours', text: 'Change the multiplier to the number of choices the statement gives.' },
    { name: 'Limit', text: 'Add a cap on group size if the statement limits it.' },
  ],
  patterns: [
    { name: 'Layered DP', text: 'Each sheet either starts a new group or joins an existing one.' },
    { name: 'Modular count', text: 'Keep counts modulo the prime the statement names.' },
  ],
};
