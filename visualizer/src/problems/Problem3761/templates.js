// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def min_mirror_pair_distance(nums):\n    last = {}\n    best = -1\n    for j, x in enumerate(nums):\n        if x in last:\n            gap = j - last[x]\n            if best == -1 or gap < best:\n                best = gap\n        last[int(str(x)[::-1])] = j\n    return best\n";

export const template = {
  category: 'Hash Table',
  pattern: 'Latest index per value',
  templateName: "minimum-absolute-distance-between-mirror-pairs",
  title: "Minimum Absolute Distance Between Mirror Pairs",
  similarProblems: [
    { number: 2442, title: 'Count Number of Distinct Integers After Reverse Operations', relation: 'similar_to', pattern: 'compare each number with its digit reversal' },
    { number: 219, title: 'Contains Duplicate II', relation: 'similar_to', pattern: 'remember the latest index of each value' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Digit reverse', text: 'Reverse by string slicing or by repeated divmod; both give the same value.' },
    { name: 'Farthest pair', text: 'Keep the first index instead of the latest to find the largest gap.' },
  ],
  patterns: [
    { name: 'Store reversed keys', text: 'Store each value\'s index under its own value and look up the current value\'s reverse.' },
    { name: 'Edge case', text: 'A number can be its own reverse, so look up before inserting itself.' },
  ],
};
