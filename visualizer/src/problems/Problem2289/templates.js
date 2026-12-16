// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the monotonic stack with a rounds count: each value remembers how many rounds it survives.

const SIMILAR = [
  { number: 739, title: 'Daily Temperatures', relation: 'similar_to', pattern: 'monotonic stack that pops smaller items and reads the gap' },
  { number: 496, title: 'Next Greater Element I', relation: 'similar_to', pattern: 'monotonic stack that records the result for each popped item' },
];

const CODE = `def steps_to_non_decreasing(nums):
    steps = [0] * len(nums)
    stack = []                        # indices with values that do not yet have a larger ahead
    answer = 0
    for i, value in enumerate(nums):
        best_before = 0
        while stack and nums[stack[-1]] <= value:
            j = stack.pop()          # a smaller earlier value is removed in the round
            best_before = max(best_before, steps[j])
        steps[i] = 0 if not stack else best_before + 1
        answer = max(answer, steps[i])
        stack.append(i)
    return answer
`;

export const template = {
  category: 'Monotonic Stack',
  pattern: 'Stack with round counts',
  templateName: 'monotonic-stack-rounds',
  title: 'Rounds until an array is non-decreasing',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Reverse the scan or flip the comparison for a non-increasing goal.' },
    { name: 'Removal rule', text: 'Change the pop test if removals depend on a different comparison.' },
    { name: 'Output', text: 'Return the per-index rounds instead of the maximum by keeping the steps array.' },
  ],
  patterns: [
    { name: 'Stack of blockers', text: 'The stack holds values that still block later elements.' },
    { name: 'Round count from popped items', text: 'A value waits one round longer than the slowest item it removed.' },
    { name: 'One scan', text: 'Each index is pushed and popped at most once.' },
  ],
};
