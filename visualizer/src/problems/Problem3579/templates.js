// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "from collections import Counter\nfrom math import inf\n\n\ndef min_operations(word1, word2):\n    def price(have, want):\n        open_pairs = Counter()\n        cost = 0\n        for a, b in zip(have, want):\n            if a == b:\n                continue\n            if open_pairs[(b, a)] > 0:\n                open_pairs[(b, a)] -= 1\n            else:\n                open_pairs[(a, b)] += 1\n                cost += 1\n        return cost\n\n    n = len(word1)\n    dp = [0] + [inf] * n\n    for end in range(1, n + 1):\n        for start in range(end):\n            have, want = word1[start:end], word2[start:end]\n            plain = price(have, want)\n            flipped = 1 + price(have[::-1], want)\n            dp[end] = min(dp[end], dp[start] + min(plain, flipped))\n    return dp[n]\n";

export const template = {
  category: "String",
  pattern: "String + Greedy",
  templateName: "minimum-steps-to-convert-string-with-operations",
  title: "Minimum Steps to Convert String with Operations",
  similarProblems: [
    { number: 72, title: 'Edit Distance', relation: 'similar_to', pattern: 'replace or change letters to match' },
    { number: 132, title: 'Palindrome Partitioning II', relation: 'similar_to', pattern: 'split into pieces by DP' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'No reverse', text: 'Without reverse, each piece costs only its mismatches.' },
    { name: 'Cost per op', text: 'Different costs change the cost of a piece.' },
    { name: 'One piece', text: 'With only one piece, no DP is needed.' },
  ],
  patterns: [{ name: 'Core idea', text: "Cut word1 into contiguous pieces and turn it into the equal-length word2 using the fewest operations. Within a piece you may replace a letter, swap two letters or reverse the whole piece, and each index can take part in at most one operation of each kind." }],
};
