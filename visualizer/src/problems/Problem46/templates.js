// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the backtracking method with a used flag per position: choose an unused value,
// recurse for the next depth, then undo the choice so the next value can be tried.

const SIMILAR = [
  { number: 47, title: 'Permutations II', relation: 'variation_of', pattern: 'the input may repeat, so equal values are skipped at the same depth' },
  { number: 31, title: 'Next Permutation', relation: 'similar_to', pattern: 'work with the ordering of a sequence rather than enumerating every ordering' },
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'the same choose-recurse-undo loop, but each value is either taken or left out' },
];

const CODE = `def permute(nums):
    result = []
    used = [False] * len(nums)
    path = []

    def backtrack():
        if len(path) == len(nums):
            result.append(list(path))
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return result
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Choose, recurse, undo',
  templateName: 'backtrack-choose-undo',
  title: 'Permutations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Repeated values', text: 'When the input may contain duplicates, sort it and skip a value whose equal predecessor is still unused, so each ordering is produced once.' },
    { name: 'Partial length', text: 'Stop at a target length k instead of n to enumerate arrangements of k items out of n.' },
    { name: 'Record rule', text: 'Change what is stored at a complete path, such as its sum or a count, while the choose and undo steps stay the same.' },
  ],
  patterns: [
    { name: 'Undo every choice', text: 'Each choice is reverted right after its recursive call, so the shared path and used flags are correct for the next candidate.' },
    { name: 'Copy when recording', text: 'The path is shared and keeps changing, so a snapshot is stored when a complete answer is reached.' },
    { name: 'Track used positions', text: 'A flag per position stops a value from being picked twice in the same ordering while still allowing equal values at different positions.' },
  ],
};
