// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the start-index backtracking method: at each node, record the current path,
// then extend it only with later elements so every subset is produced exactly once.

const SIMILAR = [
  { number: 90, title: 'Subsets II', relation: 'variation_of', pattern: 'the input may repeat, so equal neighbours are skipped at each level' },
  { number: 77, title: 'Combinations', relation: 'similar_to', pattern: 'the same start-index recursion, but only paths of a fixed length are kept' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'the same backtracking with undo, but every position may take any unused value' },
];

const CODE = `def subsets(nums):
    result = []
    path = []

    def backtrack(start):
        result.append(path.copy())
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Include or skip with a start index',
  templateName: 'start-index-backtracking',
  title: 'Subsets',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Repeated values', text: 'When equal values may appear, sort first and skip a value that equals its predecessor at the same depth so duplicate subsets are not produced.' },
    { name: 'Size limit', text: 'Record a path only when its length matches the required size, and prune branches that cannot reach that size.' },
    { name: 'Selection rule', text: 'Filter the recorded path by a condition such as a target sum, and keep the same recursion; only the record step changes.' },
  ],
  patterns: [
    { name: 'Record at every node', text: 'Each node of the search is already a valid answer, so the current path is stored before any further extension.' },
    { name: 'Later elements only', text: 'Recursing from i + 1 means each subset is built in a single order, so no subset is generated twice.' },
    { name: 'Undo after returning', text: 'Removing the last value after the recursive call restores the shared path for the next choice at the same node.' },
  ],
};
