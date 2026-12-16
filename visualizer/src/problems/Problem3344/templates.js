// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy budget: keep each array as long as the running size fits, adding the next value only when it helps.

export const template = {
  category: 'Greedy',
  pattern: 'Pick the largest size that fits',
  templateName: 'max-length-greedy',
  title: 'Maximum sized array',
  similarProblems: [
    { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'sort and match greedily under a limit' },
    { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'a running total against a limit' },
  ],
  code: `def max_sized_array(sizes, limit):
    total = 0
    count = 0
    # take values in increasing order while the running total stays within the limit
    for s in sorted(sizes):
        if total + s > limit:
            break
        total += s
        count += 1
    return count
`,
  commonChanges: [
    { name: 'Limit', text: 'Change the limit test; the sorted running total stays the same.' },
  ],
  patterns: [
    { name: 'Sorted running total', text: 'Smallest-first maximises how many items fit under a limit.' },
  ],
};
