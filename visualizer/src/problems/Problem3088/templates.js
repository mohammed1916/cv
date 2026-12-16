// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: interleave to break palindromes. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 5, title: "Longest Palindromic Substring", relation: "similar_to", pattern: "palindrome checks across positions" },
  { number: 9, title: "Palindrome Number", relation: "similar_to", pattern: "mirror comparison of characters" },
];

const CODE = "from collections import Counter\nfrom functools import lru_cache\n\ndef make_anti_palindrome(s):\n    n = len(s)\n    if n % 2 == 1:\n        return \"-1\"\n    total = Counter(s)\n\n    def allowed(prefix, c):\n        mirror = n - 1 - len(prefix)\n        return not (mirror < len(prefix) and prefix[mirror] == c)\n\n    @lru_cache(maxsize=None)\n    def can_finish(prefix):\n        if len(prefix) == n:\n            return True\n        left = total - Counter(prefix)\n        for c in sorted(left):\n            if allowed(prefix, c) and can_finish(prefix + c):\n                return True\n        return False\n\n    prefix = \"\"\n    while len(prefix) < n:\n        left = total - Counter(prefix)\n        for c in sorted(left):\n            if allowed(prefix, c) and can_finish(prefix + c):\n                prefix += c\n                break\n        else:\n            return \"-1\"\n    return prefix\n";

export const template = {
  category: "Greedy",
  pattern: "Interleave to break palindromes",
  templateName: "interleave-break-palindrome",
  title: "Make String Anti-palindrome",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Anti-palindrome", text: "No position may match its mirror." },
    { name: "Groups", text: "Equal letters are grouped and interleaved." },
    { name: "Impossible", text: "If one letter takes more than half, the answer is impossible." },
  ],
  patterns: [
    { name: "Count letters", text: "Count each letter first." },
    { name: "Place by frequency", text: "Place the most common letter at the non-mirror positions." },
  ],
};
