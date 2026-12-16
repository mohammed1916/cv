// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template splits the number into ones with a greedy rule, which is cheapest when each split costs the same.

const SIMILAR = [
  { number: 1005, title: 'Maximize Sum Of Array After K Negations', relation: 'similar_to', pattern: 'a greedy choice applied in sorted order until the budget is used' },
];

const CODE = `def min_cost_split_ones(n, split_cost):
    # every split of a piece into two costs split_cost, so the count of splits is fixed
    return (n - 1) * split_cost
`;

export const template = {
  category: 'Greedy',
  pattern: 'Fixed split count',
  templateName: 'fixed-split-cost',
  title: 'Minimum cost to split into ones',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost rule', text: 'If split costs depend on size, use a DP over piece sizes instead.' },
    { name: 'Piece count', text: 'Change the count formula if the statement does not require single units.' },
  ],
  patterns: [
    { name: 'Count the splits', text: 'Turning one piece into n ones takes a fixed number of splits.' },
    { name: 'Check the cost model', text: 'Use the formula only when every split has the same cost.' },
  ],
};
