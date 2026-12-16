// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def count_alternating(nums):
    total = 0
    run = 0                          # subarrays ending here with no equal neighbours
    for i in range(len(nums)):
        if i > 0 and nums[i] != nums[i - 1]:
            run += 1                 # the run grows when the values alternate
        else:
            run = 1                  # a repeated value starts a new run
        total += run
    return total
`;

export const template = {
  category: 'Subarrays',
  pattern: 'Alternating run length',
  templateName: 'alternating-run-count',
  title: 'Count alternating subarrays',
  similarProblems: [
    { number: 978, title: 'Longest Turbulent Subarray', relation: 'similar_to', pattern: 'track a run of alternating comparisons' },
    { number: 2348, title: 'Number of Zero-Filled Subarrays', relation: 'similar_to', pattern: 'count subarrays from run lengths' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Strict alternation', text: 'Equal neighbours break a run, so reset the length.' },
    { name: 'Largest run', text: 'Keep the maximum length instead of summing counts.' },
  ],
  patterns: [
    { name: 'Run length', text: 'Extend the run when the next value differs from the previous one.' },
    { name: 'Add the run', text: 'Each end index adds as many subarrays as the run length.' },
  ],
};
