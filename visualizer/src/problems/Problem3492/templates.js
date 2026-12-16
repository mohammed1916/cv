// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy fill: when every item has the same weight, add items until the next would exceed the limit.

const SIMILAR = [
  { number: 881, title: 'Boats to Save People', relation: 'similar_to', pattern: 'sort and pair items with a load limit' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'greedy load under a capacity limit' },
];

const CODE = `def max_containers(n, m, max_weight, weight):
    # every container has the same weight, so the count is limited by the weight and by the grid
    grid_cells = n * m
    by_weight = max_weight // weight
    return min(grid_cells, by_weight)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Add until the limit',
  templateName: 'greedy-capacity-fill',
  title: 'Containers that fit a weight limit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Weights differ', text: 'Sort the weights and add the lightest first when items are not equal.' },
    { name: 'Grid', text: 'Change the grid bound when positions are limited by a shape.' },
    { name: 'Limit', text: 'Change the comparison when the limit is inclusive or exclusive.' },
  ],
  patterns: [
    { name: 'Capacity check', text: 'One division gives how many items the weight limit allows.' },
    { name: 'Cap by space', text: 'The space available caps the count as well.' },
  ],
};
