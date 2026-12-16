// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def smallest_permutation_greater(s, target):\n    n = len(s)\n    for p in range(n - 1, -1, -1):\n        avail = {}\n        for ch in s:\n            avail[ch] = avail.get(ch, 0) + 1\n        ok = True\n        for ch in target[:p]:\n            if avail.get(ch, 0) == 0:\n                ok = False\n                break\n            avail[ch] -= 1\n        if not ok:\n            continue\n        pick = None\n        for code in range(ord(target[p]) + 1, ord('z') + 1):\n            ch = chr(code)\n            if avail.get(ch, 0) > 0:\n                pick = ch\n                break\n        if pick is None:\n            continue\n        avail[pick] -= 1\n        rest = ''.join(ch * avail[ch] for ch in sorted(avail))\n        return target[:p] + pick + rest\n    return ''\n";

export const template = {
  category: 'Greedy',
  pattern: 'Reuse the prefix, bump, then sort',
  templateName: "lexicographically-smallest-permutation-greater-than-target",
  title: "Lexicographically Smallest Permutation Greater Than Target",
  similarProblems: [
    { number: 31, title: 'Next Permutation', relation: 'similar_to', pattern: 'find the point to change, then order the rest' },
    { number: 556, title: 'Next Greater Element III', relation: 'similar_to', pattern: 'bump a digit and arrange the tail' },
    { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'build a permutation position by position' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Smaller target', text: 'To find the next smaller permutation, bump downward and sort the tail in descending order.' },
    { name: 'Must be a permutation', text: 'Only use letters still available from the source multiset.' },
  ],
  patterns: [
    { name: 'Longest reusable prefix', text: 'Keep the longest prefix of target that the letters can still build.' },
    { name: 'Edge case', text: 'If no greater permutation exists, return an empty answer.' },
  ],
};
