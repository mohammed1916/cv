// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a frequency balance: lower the larger counts toward the smaller ones, and find the cheapest target.

export const template = {
  category: 'Greedy',
  pattern: 'Balance frequencies to a target',
  templateName: 'frequency-balance',
  title: 'Minimum operations to make character frequencies equal',
  similarProblems: [
    { number: 1647, title: 'Minimum Deletions to Make Character Frequencies Unique', relation: 'similar_to', pattern: 'sort the counts and adjust them' },
    { number: 1941, title: 'Check if All Characters Have Equal Number of Occurrences', relation: 'similar_to', pattern: 'compare character counts' },
  ],
  code: `from collections import Counter

def min_frequency_operations(word):
    counts = sorted(Counter(word).values())
    best = None
    # try each target frequency and sum the cost to reach it
    for target in range(1, counts[-1] + 1):
        cost = sum(abs(c - target) for c in counts)
        best = cost if best is None else min(best, cost)
    return best
`,
  commonChanges: [
    { name: 'Operation', text: 'Change the cost per step; the target search stays the same.' },
  ],
  patterns: [
    { name: 'Target sweep', text: 'Try each candidate target and keep the cheapest total.' },
  ],
};
