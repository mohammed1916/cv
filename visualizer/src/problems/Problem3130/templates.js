// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count stable binary arrays with prefix sums over a run-length window, modulo 1000000007.

const SIMILAR = [
  { number: 3129, title: "Find All Possible Stable Binary Arrays I", relation: "variation_of", pattern: "the same count with smaller inputs" },
  { number: 70, title: "Climbing Stairs", relation: "similar_to", pattern: "ways with a window of steps" },
  { number: 62, title: "Unique Paths", relation: "general_pattern", pattern: "counting paths with prefix sums" },
];

const CODE = `def stable_arrays(zero, one, limit):
    MOD = 1000000007
    dp0 = [[0] * (one + 1) for _ in range(zero + 1)]
    dp1 = [[0] * (one + 1) for _ in range(zero + 1)]
    for i in range(1, zero + 1):
        dp0[i][0] = 1 if i <= limit else 0
    for j in range(1, one + 1):
        dp1[0][j] = 1 if j <= limit else 0
    for i in range(1, zero + 1):
        for j in range(1, one + 1):
            dp0[i][j] = (dp0[i - 1][j] + dp1[i - 1][j]) % MOD
            dp1[i][j] = (dp0[i][j - 1] + dp1[i][j - 1]) % MOD
            if i > limit:
                dp0[i][j] = (dp0[i][j] - dp1[i - limit - 1][j]) % MOD
            if j > limit:
                dp1[i][j] = (dp1[i][j] - dp0[i][j - limit - 1]) % MOD
    return (dp0[zero][one] + dp1[zero][one]) % MOD
`;

export const template = {
  category: "Dynamic Programming",
  pattern: "Ways with a run-length limit and prefix sums",
  templateName: "run-limit-prefix-dp",
  title: "Count stable binary arrays for large inputs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Run limit", text: "Change the limit test when runs are capped differently." },
    { name: "Counts", text: "Swap zero and one roles when the statement names them differently." },
    { name: "Modulus", text: "Keep the modulus from the statement." },
  ],
  patterns: [
    { name: "Ending state", text: "Each table cell is the count ending with zero or one." },
    { name: "Subtract long runs", text: "Runs over the limit are removed with one subtraction." },
    { name: "Modular subtraction", text: "Keep values positive modulo the prime." },
  ],
};
