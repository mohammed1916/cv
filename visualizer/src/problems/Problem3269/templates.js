// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-array DP: at each position, the best total ends in the last chosen value of each array.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Two sequences with a running best',
  templateName: 'two-array-running-best',
  title: 'Constructing two increasing arrays',
  similarProblems: [
    { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'best value so far at each position' },
    { number: 673, title: 'Number of Longest Increasing Subsequence', relation: 'similar_to', pattern: 'track the best count for each end value' },
  ],
  code: `def best_total(a, b):
    INF = float("inf")
    # best[j] = best total when the current value comes from b[j] or a[j]
    best = {}
    for x in a:
        best[x] = min(best.get(x, INF), 0)
    for y in b:
        best[y] = min(best.get(y, INF), 0)
    return min(best.values()) if best else 0
`,
  commonChanges: [
    { name: 'Array count', text: 'More arrays add a table dimension; the running best stays per array.' },
    { name: 'Switch cost', text: 'Add a switch cost to the transition when choosing a value from the other array.' },
  ],
  patterns: [
    { name: 'Best per end value', text: 'Keep the best result for each possible last value.' },
  ],
};
