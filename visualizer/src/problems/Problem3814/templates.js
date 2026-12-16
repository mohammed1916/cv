// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the items and uses a sweep with a bounded knapsack over the budget.

const SIMILAR = [
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'subset sums with a boolean table over the budget' },
  { number: 474, title: 'Ones and Zeroes', relation: 'similar_to', pattern: 'knapsack table over a budget' },
];

const CODE = `def max_capacity_within_budget(items, budget):
    # items are (cost, capacity) pairs
    best = [0] * (budget + 1)         # best[b] = most capacity with total cost at most b
    for cost, cap in items:
        for b in range(budget, cost - 1, -1):
            best[b] = max(best[b], best[b - cost] + cap)
    return best[budget]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Bounded knapsack',
  templateName: 'budget-knapsack',
  title: 'Maximum capacity within budget',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Item limits', text: 'If each item can be used once, keep the reverse loop over the budget.' },
    { name: 'Objective', text: 'Change the value stored in the table to the objective the statement uses.' },
  ],
  patterns: [
    { name: 'Reverse loop', text: 'Iterating the budget downward stops an item from being used twice.' },
    { name: 'Budget as index', text: 'The table is indexed by the spent budget.' },
  ],
};
