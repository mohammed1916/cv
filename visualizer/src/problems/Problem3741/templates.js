// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def minimum_distance(nums):\n    positions = {}\n    for idx, value in enumerate(nums):\n        positions.setdefault(value, []).append(idx)\n    best = -1\n    for idxs in positions.values():\n        for t in range(len(idxs) - 2):\n            dist = 2 * (idxs[t + 2] - idxs[t])\n            if best == -1 or dist < best:\n                best = dist\n    return best\n";

export const template = {
  category: 'Hash Table',
  pattern: 'Group indices per value',
  templateName: "minimum-distance-between-three-equal-elements-ii",
  title: "Minimum Distance Between Three Equal Elements II",
  similarProblems: [
    { number: 219, title: 'Contains Duplicate II', relation: 'similar_to', pattern: 'group indices of equal values and compare nearby ones' },
    { number: 243, title: 'Shortest Word Distance', relation: 'similar_to', pattern: 'minimum distance between index positions' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Pairs instead', text: 'For pairs, compare each index with the previous index of the same value.' },
    { name: 'More copies', text: 'For m copies, take windows of m consecutive indices in each group.' },
  ],
  patterns: [
    { name: 'Consecutive triples win', text: 'For each value, only three consecutive indices in its list can be the best.' },
    { name: 'Edge case', text: 'Fewer than three copies of a value means it gives no triple.' },
  ],
};
