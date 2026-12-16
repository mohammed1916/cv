// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the adjacent-pair test: a split works when some neighbouring pair is large enough, or when the array is short.

const SIMILAR = [
  // Only loose matches exist: both split an array under a sum rule.
  { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'split an array into parts under a sum limit' },
  { number: 659, title: 'Split Array into Consecutive Subsequences', relation: 'similar_to', pattern: 'a greedy rule decides whether a split is possible' },
];

const CODE = `def can_split(nums, m):
    if len(nums) <= 2:
        return True                      # a short array can always be split as allowed
    for i in range(len(nums) - 1):
        if nums[i] + nums[i + 1] >= m:   # one neighbouring pair is large enough
            return True
    return False
`;

export const template = {
  category: 'Greedy',
  pattern: 'Check one adjacent pair',
  templateName: 'adjacent-pair-threshold',
  title: 'Split an array when one neighbouring pair is large enough',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Change the sum or the comparison to match the required rule.' },
    { name: 'Groups', text: 'For more than two groups, the test changes to a count of qualifying pairs.' },
    { name: 'Empty case', text: 'Handle an empty array as its own case.' },
  ],
  patterns: [
    { name: 'One witness is enough', text: 'A single good pair proves the split exists.' },
    { name: 'Small cases first', text: 'Very short arrays never need the scan.' },
    { name: 'Linear check', text: 'The pairs are scanned once.' },
  ],
};
