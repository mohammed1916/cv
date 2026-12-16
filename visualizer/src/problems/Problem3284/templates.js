// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a running sum over consecutive runs: a run ends where the next value breaks the pattern, and each run's total is added.

export const template = {
  category: 'Prefix Sums',
  pattern: 'Sum over consecutive runs',
  templateName: 'run-sum-scan',
  title: 'Sum of consecutive subarrays',
  similarProblems: [
    { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'a running value resets when the pattern breaks' },
    { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix totals over subarrays' },
  ],
  code: `def sum_of_runs(nums):
    total = 0
    run_start = 0
    run_sum = 0
    for i, x in enumerate(nums):
        if i > 0 and abs(x - nums[i - 1]) != 1:
            run_start = i
            run_sum = 0
        run_sum += x
        total += run_sum
    return total
`,
  commonChanges: [
    { name: 'Break rule', text: 'Change the test that ends a run; the running sum stays the same.' },
  ],
  patterns: [
    { name: 'Restart on break', text: 'Reset the running total at each break and add it to the answer.' },
  ],
};
