// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy bag fill: take the largest-value groups first until k items are chosen.

const SIMILAR = [
  { number: 1833, title: 'Maximum Ice Cream Bars', relation: 'similar_to', pattern: 'take the best items first until a budget runs out' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `def kItemsWithMaximumSum(numOnes, numZeros, numNegOnes, k):
    take = min(k, numOnes)
    k -= take
    total = take                      # ones add 1 each
    take = min(k, numZeros)
    k -= take                         # zeros add nothing
    total -= min(k, numNegOnes)       # negative ones are the last resort
    return total
`;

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
