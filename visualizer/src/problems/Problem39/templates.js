// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted backtracking search: sort the candidates, then at each index either reuse the current candidate or move past it, pruning when the running total overshoots.

const SIMILAR = [
  { number: 40, title: 'Combination Sum II', relation: 'variation_of', pattern: 'each candidate may be used once, and duplicates must be skipped at the same depth' },
  { number: 216, title: 'Combination Sum III', relation: 'variation_of', pattern: 'pick a fixed count of distinct digits from 1 to 9 that add up to the target' },
  { number: 77, title: 'Combinations', relation: 'similar_to', pattern: 'the same index-based recursion builds every k-element subset without a sum rule' },
];

const CODE = `def combination_sum(candidates, target):
    candidates = sorted(candidates)
    result = []
    path = []

    def dfs(start, remaining):
        if remaining == 0:
            result.append(path.copy())
            return
        for i in range(start, len(candidates)):
            value = candidates[i]
            if value > remaining:
                break
            path.append(value)
            dfs(i, remaining - value)
            path.pop()

    dfs(0, target)
    return result
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Sorted backtracking with reuse and pruning',
  templateName: 'sorted-backtracking-sum',
  title: 'Combination sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Single use', text: 'If each candidate may be used only once, recurse with i + 1 instead of i and skip equal values at the same depth so duplicate combinations are not produced.' },
    { name: 'Fixed count', text: 'Add a length limit to the path and stop when it is reached; the same recursion then enumerates combinations of exactly k items.' },
    { name: 'Return value', text: 'Return only the number of valid combinations or the first one found by stopping early; the search order and the pruning stay the same.' },
  ],
  patterns: [
    { name: 'Sort then prune', text: 'With candidates sorted ascending, the first value that overshoots the remaining amount means every later value overshoots too, so the loop can stop.' },
    { name: 'Reuse by passing the index', text: 'Recursing with the same index lets a candidate be picked again, while moving the start index forward keeps each combination in a fixed order.' },
    { name: 'Undo after recursing', text: 'The path is extended before the recursive call and popped afterwards, so every branch sees exactly the items chosen on its own route.' },
  ],
};
