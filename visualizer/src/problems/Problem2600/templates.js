// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy bag fill: take the largest-value groups first until k items are chosen.

const CODE = `def kItemsWithMaximumSum(numOnes, numZeros, numNegOnes, k):
    take = min(k, numOnes)
    k -= take
    total = take                      # ones add 1 each
    take = min(k, numZeros)
    k -= take                         # zeros add nothing
    total -= min(k, numNegOnes)       # negative ones are the last resort
    return total
`;

const SIMILAR = [
  { number: 1710, title: 'Maximum Units on a Truck', relation: 'general_pattern', pattern: 'take the highest-value group first' },
  { number: 2587, title: 'Rearrange Array to Maximize Prefix Score', relation: 'general_pattern', pattern: 'greedy ordering by value' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Fill by value order',
  templateName: 'greedy-by-value-groups',
  title: 'K items with the maximum sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group values', text: 'Change the value of each group and keep the fill order by value.' },
    { name: 'Required count', text: 'Change k; the fill stops once k items are taken.' },
  ],
  patterns: [
    { name: 'Best groups first', text: 'Choose the highest-value group until it runs out.' },
    { name: 'Cheapest last', text: 'Use the least valuable items only when forced.' },
  ],
};
