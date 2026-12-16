// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a shift-and-compare: try each right shift and count the positions where the two arrays agree.

export const template = {
  category: 'Arrays',
  pattern: 'Try each shift and count matches',
  templateName: 'shift-match-count',
  title: 'Maximum number of matching indices after right shifts',
  similarProblems: [
    { number: 1995, title: 'Count Special Quadruplets', relation: 'similar_to', pattern: 'count index matches over arrays' },
    { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'compare shifted positions' },
  ],
  code: `def max_matching_after_shifts(nums1, nums2):
    n = len(nums1)
    best = 0
    # a right shift by s moves nums1[i] to position (i + s) % n
    for s in range(n):
        matches = sum(1 for i in range(n) if nums1[i] == nums2[(i + s) % n])
        best = max(best, matches)
    return best
`,
  commonChanges: [
    { name: 'Shift direction', text: 'Change the index formula for a left shift.' },
  ],
  patterns: [
    { name: 'Shift scan', text: 'Try every shift and keep the one with the most matches.' },
  ],
};
