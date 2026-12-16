// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def longest_chain(words, groups, can_link):
    n = len(words)
    dp = [1] * n
    prev = [-1] * n
    for i in range(n):
        for j in range(i):
            if groups[j] != groups[i] and can_link(words[j], words[i]) and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
                prev[i] = j
    end = max(range(n), key=lambda i: dp[i])
    return dp[end]
`;

export const template = {
  category: "Dynamic programming",
  pattern: "Longest chain ending at each item",
  templateName: "chain-dp",
  title: "Longest chain where each link is allowed",
  similarProblems: [
    { number: 2900, title: "Longest Unequal Adjacent Groups Subsequence I", relation: "variation_of", pattern: "the easier version without the one-letter distance" },
    { number: 368, title: "Largest Divisible Subset", relation: "similar_to", pattern: "DP with predecessor table to rebuild the chain" },
    { number: 1048, title: "Longest String Chain", relation: "similar_to", pattern: "chain words that differ by a small edit" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Different closeness rule", text: "Change the check that two words are adjacent in the chain, for example allow length changes." },
    { name: "Return only length", text: "Drop the predecessor table if only the best length is needed." },
  ],
  patterns: [
    { name: "Predecessor table", text: "Store for each index the best previous index so the chain can be rebuilt backwards." },
    { name: "Pair test", text: "Two words connect when lengths match, groups differ and exactly one position differs." },
  ],
};
