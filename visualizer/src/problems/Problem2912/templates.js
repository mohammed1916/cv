// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count move sequences on a grid where each move jumps along a row or column. Four class counts relative to the destination track every route.

const SIMILAR = [
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'count paths on a grid by moves' },
  { number: 1269, title: 'Number of Ways to Stay in the Same Place After Some Steps', relation: 'similar_to', pattern: 'two-state counts over steps' },
  { number: 576, title: 'Out of Boundary Paths', relation: 'similar_to', pattern: 'count walks with a step limit' },
];

const CODE = `same = [1, 0, 0, 0]          # ways to be on the destination, and on each class of cell
for step in range(k):
    same, other = update_classes(same)   # each move changes the class by the rule
return same[0]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Class counts relative to the destination',
  templateName: 'class-counts-dp',
  title: 'Number of Ways to Reach Destination in the Grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Grid size', text: 'Large grids need count classes, not a full table.' },
    { name: 'Moves', text: 'Each step jumps along a row or column.' },
    { name: 'Modulus', text: 'Results are reported modulo the rule’s value.' },
  ],
  patterns: [
    { name: 'Classes', text: 'Cells are grouped by their distance to the destination.' },
    { name: 'Step update', text: 'Each class moves to the others in one step.' },
    { name: 'Modulo', text: 'Keep counts small at each step.' },
  ],
};
