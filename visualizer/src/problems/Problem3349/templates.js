// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a scan for two adjacent strictly increasing runs of length k, checked at each start.

export const template = {
  category: 'Arrays',
  pattern: 'Check adjacent windows',
  templateName: 'adjacent-run-check',
  title: 'Adjacent increasing subarrays detection I',
  similarProblems: [
    { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'track the length of an increasing run' },
    { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a single scan with stored results' },
  ],
  code: `def has_adjacent_increasing(nums, k):
    def increasing(start):
        return all(nums[i] < nums[i + 1] for i in range(start, start + k - 1))
    for start in range(len(nums) - 2 * k + 1):
        if increasing(start) and increasing(start + k):
            return True
    return False
`,
  commonChanges: [
    { name: 'Run length', text: 'Change k; the adjacent-run check stays the same.' },
  ],
  patterns: [
    { name: 'Adjacent windows', text: 'Compare two neighbouring windows at each start.' },
  ],
};
