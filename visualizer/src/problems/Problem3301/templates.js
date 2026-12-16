// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy from the largest: assign each tower the largest height that stays below the one above it.

export const template = {
  category: 'Greedy',
  pattern: 'Sort then cap each value below the next',
  templateName: 'sorted-cap-greedy',
  title: 'Maximize the total height of unique towers',
  similarProblems: [
    { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'sort and match greedily' },
    { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort and keep a running limit' },
  ],
  code: `def max_total_height(maximum):
    # process from the largest limit; each tower must be strictly below the one assigned before it
    heights = []
    cap = float("inf")
    for limit in sorted(maximum, reverse=True):
        h = min(limit, cap - 1)
        if h <= 0:
            return -1
        heights.append(h)
        cap = h
    return sum(heights)
`,
  commonChanges: [
    { name: 'Uniqueness', text: 'Change the strictness of the cap if the towers may share a height.' },
  ],
  patterns: [
    { name: 'Cap from above', text: 'Sorting from the top and capping each value keeps every height unique.' },
  ],
};
