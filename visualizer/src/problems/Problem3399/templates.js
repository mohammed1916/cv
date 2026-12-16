// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def smallest_identical_length(s, numOps):\n    bits = [int(c) for c in s]\n    n = len(bits)\n    INF = float(\"inf\")\n\n    def fewest_flips(limit):\n        best = [[INF] * (limit + 1) for _ in range(2)]\n        best[0][1] = 0 if bits[0] == 0 else 1\n        best[1][1] = 0 if bits[0] == 1 else 1\n        for i in range(1, n):\n            nxt = [[INF] * (limit + 1) for _ in range(2)]\n            for c in range(2):\n                cost = 0 if c == bits[i] else 1\n                nxt[c][1] = min(best[1 - c]) + cost\n                for r in range(2, limit + 1):\n                    nxt[c][r] = best[c][r - 1] + cost\n            best = nxt\n        return min(min(best[0]), min(best[1]))\n\n    low, high = 1, n\n    while low < high:\n        mid = (low + high) // 2\n        if fewest_flips(mid) <= numOps:\n            high = mid\n        else:\n            low = mid + 1\n    return low\n";

export const template = {
  category: "Tree",
  pattern: "Tree + String",
  templateName: "smallest-substring-with-identical-characters-ii",
  title: "Smallest Substring With Identical Characters II",
  similarProblems: [
    { number: 3398, title: 'Smallest Substring With Identical Characters I', relation: 'similar_to', pattern: 'same rule on a smaller input' },
    { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search on the answer with a greedy check' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Smaller input', text: 'For short strings, try every run limit with a plain scan instead of a DP.' },
    { name: 'Flip budget', text: 'Compare the flips needed at a run limit with the allowed flips, as in binary search on the answer.' },
    { name: 'Limit of one', text: 'For a limit of 1, only the two alternating patterns need checking.' },
  ],
  patterns: [{ name: 'Core idea', text: "Binary search the longest run allowed and count the fewest flips with a dynamic program over the last character and run length." }],
};
