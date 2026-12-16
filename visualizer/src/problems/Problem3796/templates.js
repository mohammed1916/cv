// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a one-dimensional DP where each value is the best total that ends at a position.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'keep the best value that ends at each position' },
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'best value so far from a short recurrence' },
];

const CODE = `def max_constrained_value(vals, limit):
    n = len(vals)
    best = list(vals)                 # best[i] = best value of a sequence ending at i
    for i in range(n):
        for j in range(max(0, i - limit), i):
            best[i] = max(best[i], best[j] + vals[i])
    return max(best) if best else 0
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Best ending value',
  templateName: 'bounded-window-dp',
  title: 'Find maximum value in a constrained sequence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Constraint', text: 'Change the look-back window to the gap rule in the statement.' },
    { name: 'Combine', text: 'Replace the addition with the combination rule the statement defines.' },
  ],
  patterns: [
    { name: 'Ending state', text: 'Each DP entry records the best value for sequences that end at one index.' },
    { name: 'Bounded look-back', text: 'A limit on the gap turns the transition into a window over earlier entries.' },
  ],
};
