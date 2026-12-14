// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def smallest_permutation_greater(s, target):\n    n = len(s)\n    for p in range(n - 1, -1, -1):\n        avail = {}\n        for ch in s:\n            avail[ch] = avail.get(ch, 0) + 1\n        ok = True\n        for ch in target[:p]:\n            if avail.get(ch, 0) == 0:\n                ok = False\n                break\n            avail[ch] -= 1\n        if not ok:\n            continue\n        pick = None\n        for code in range(ord(target[p]) + 1, ord('z') + 1):\n            ch = chr(code)\n            if avail.get(ch, 0) > 0:\n                pick = ch\n                break\n        if pick is None:\n            continue\n        avail[pick] -= 1\n        rest = ''.join(ch * avail[ch] for ch in sorted(avail))\n        return target[:p] + pick + rest\n    return ''\n";

export const template = {
  category: "Graph",
  pattern: "Graph + Backtracking",
  templateName: "lexicographically-smallest-permutation-greater-than-target",
  title: "Lexicographically Smallest Permutation Greater Than Target",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Keep the longest prefix of target that can be reused, bump the next letter upward, and sort the rest." }],
};
