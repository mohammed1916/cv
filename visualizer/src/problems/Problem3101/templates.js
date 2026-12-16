// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the run count: track the length of the current alternating run and add it to the total.

const SIMILAR = [
  { number: 978, title: 'Longest Turbulent Subarray', relation: 'similar_to', pattern: 'track a run where neighbours alternate direction' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Alternation rule', text: 'Change the neighbour test to the alternation the statement uses.' },
    { name: 'Length cap', text: 'Cap the run when subarrays may not exceed a length.' },
  ],
  patterns: [
    { name: 'Run ending here', text: 'Each position extends the run that ends just before it.' },
    { name: 'Add the run', text: 'The run length counts the subarrays ending at this index.' },
  ],
};
