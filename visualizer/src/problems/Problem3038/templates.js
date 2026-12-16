// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def max_operations(nums):
    score = nums[0] + nums[1]
    count = 0
    i = 0
    while i + 1 < len(nums):
        if nums[i] + nums[i + 1] != score:
            break                       # the target score changed, stop here
        count += 1
        i += 2                          # each operation removes the first two items
    return count
`;

export const template = {
  category: 'Greedy',
  pattern: 'Fixed target pair removal',
  templateName: 'fixed-score-pairs',
  title: 'Maximum number of operations with the same score',
  similarProblems: [
    { number: 3040, title: 'Maximum Number of Operations With the Same Score II', relation: 'variation_of', pattern: 'same score rule with removals from either end' },
    { number: 1679, title: 'Max Number of K-Sum Pairs', relation: 'similar_to', pattern: 'count pairs that reach one target sum' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Pairs from the back', text: 'Taking pairs from the end changes only which indices are read.' },
    { name: 'Any pair allowed', text: 'If pairs may come from anywhere, count with a map of seen values.' },
  ],
  patterns: [
    { name: 'Fix the target', text: 'The first pair sets the score every later pair must match.' },
    { name: 'Stop at a mismatch', text: 'The first pair that differs ends the run.' },
  ],
};
