// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy pair removal: take the two ends and count how many operations keep the same score.

const SIMILAR = [
  { number: 881, title: 'Boats to Save People', relation: 'similar_to', pattern: 'pair the two ends of a sorted list' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair choice', text: 'Change which two items an operation removes.' },
    { name: 'Score rule', text: 'Change the target score test when the operation sums differently.' },
  ],
  patterns: [
    { name: 'Fix the target', text: 'The first operation sets the score that every later operation must match.' },
    { name: 'Consume in order', text: 'Removing from the front keeps the state simple.' },
  ],
};
