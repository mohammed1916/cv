// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a run-length scan that records, for each position, how far an increasing run extends.

export const template = {
  category: 'Arrays',
  pattern: 'Run length table',
  templateName: 'increasing-run-table',
  title: 'Adjacent increasing subarrays detection II',
  similarProblems: [
    { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'track the length of an increasing run' },
    { number: 3349, title: 'Adjacent Increasing Subarrays Detection I', relation: 'variation_of', pattern: 'the same adjacent check with a maximum instead of a fixed k' },
  ],
  code: `def max_adjacent_k(nums):
    n = len(nums)
    run = [1] * n
    for i in range(1, n):
        if nums[i] > nums[i - 1]:
            run[i] = run[i - 1] + 1
    best = 0
    # two adjacent runs of length k give k = min of their lengths
    for i in range(n - 1):
        best = max(best, min(run[i], run[i + 1]) if i + 1 < n else 0)
    return best
`,
  commonChanges: [
    { name: 'Target', text: 'Report the largest k or test a fixed k against the run table.' },
  ],
  patterns: [
    { name: 'Run table', text: 'Store how far each increasing run reaches, then compare neighbours.' },
  ],
};
