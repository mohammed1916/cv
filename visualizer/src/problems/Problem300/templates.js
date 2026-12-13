// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the quadratic dynamic-programming method: for each index, record the longest
// increasing run that can end there by extending the best earlier index with a smaller value.

const SIMILAR = [
  { number: 673, title: 'Number of Longest Increasing Subsequence', relation: 'variation_of', pattern: 'the same ending-length table, plus a count of the ways each best length is reached' },
  { number: 354, title: 'Russian Doll Envelopes', relation: 'variation_of', pattern: 'sort by one dimension, then find the longest strictly increasing run on the other' },
  { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'the run must be contiguous, so only the previous index is compared' },
];

const CODE = `def length_of_lis(nums):
    if not nums:
        return 0
    best = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                best[i] = max(best[i], best[j] + 1)
    return max(best)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Best length ending at each index',
  templateName: 'ending-length-dp',
  title: 'Longest increasing subsequence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison rule', text: 'Change the test that links two indices (strictly smaller, not larger, or a custom order) and the same table still records the best chain.' },
    { name: 'Counting answer', text: 'Keep a second array with the number of ways to reach each best length, and combine the counts when a tie is found.' },
    { name: 'Contiguous form', text: 'Require adjacent indices only, so the inner loop shrinks to a single comparison with the previous element.' },
  ],
  patterns: [
    { name: 'Best ending value', text: 'Each entry stores the best answer for a subproblem that ends at that index, so later entries reuse earlier results.' },
    { name: 'Extend only valid predecessors', text: 'An earlier index contributes only when its value keeps the chain strictly increasing; other pairs are skipped.' },
    { name: 'Answer is the maximum entry', text: 'The longest chain may end anywhere, so the final answer is the largest value in the table, not the last entry.' },
  ],
};
