// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted backtracking method: sort the values, then build each subset by choosing
// values left to right, and skip a value that equals its left neighbour at the same level.

const SIMILAR = [
  { number: 78, title: 'Subsets', relation: 'variation_of', pattern: 'the same search without duplicates, so no skip rule is needed' },
  { number: 40, title: 'Combination Sum II', relation: 'similar_to', pattern: 'sort, then skip equal neighbours at the same level of the search' },
  { number: 47, title: 'Permutations II', relation: 'similar_to', pattern: 'sort, then skip a repeated value when it is not the first one used at that position' },
];

const CODE = `def subsets_with_dup(nums):
    nums.sort()
    result = []
    path = []

    def backtrack(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Sorted subset search with a same-level duplicate skip',
  templateName: 'sorted-subset-backtracking',
  title: 'Subsets II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Subset size', text: 'Stop recording only when the path reaches a required length, or record only paths that meet a sum rule; the search and the skip rule stay the same.' },
    { name: 'Reuse of values', text: 'If a value may be taken again, pass i instead of i + 1 to the recursive call, and keep the same-level skip so each distinct subset still appears once.' },
    { name: 'Return value', text: 'Return a count instead of the list, or stop early on the first match; the sorted order and the skip check are still needed to avoid repeated work.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'Sorting places equal values next to each other, so a repeat can be detected with one neighbour comparison.' },
    { name: 'Skip siblings, not descendants', text: 'The check uses i > start, so a repeated value is skipped only among choices made at the same level, while deeper choices of the same value remain allowed.' },
    { name: 'Record every path', text: 'Each node of the search tree is a valid subset, including the empty one, so the result is recorded on entry to the recursive call.' },
  ],
};
