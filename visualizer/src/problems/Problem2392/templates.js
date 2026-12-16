// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find a topological order for the row rules and one for the column rules, then place each value at both positions.

const SIMILAR = [
  { number: 210, title: 'Course Schedule II', relation: 'variation_of', pattern: 'topological order for prerequisites' },
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'detect a cycle in a dependency graph' },
  { number: 269, title: 'Alien Dictionary', relation: 'similar_to', pattern: 'order letters from pairwise rules' },
];

const CODE = `row_order = topo_order(k, row_conditions)     # None when there is a cycle
col_order = topo_order(k, col_conditions)
if row_order is None or col_order is None:
    return []
row_pos = {v: i for i, v in enumerate(row_order)}
col_pos = {v: i for i, v in enumerate(col_order)}
matrix = [[0] * k for _ in range(k)]
for v in range(1, k + 1):
    matrix[row_pos[v]][col_pos[v]] = v
return matrix
`;

export const template = {
  category: 'Array',
  pattern: 'Two topological orders',
  templateName: 'two-topo-orders',
  title: 'Build a Matrix With Conditions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cycle', text: 'A cycle in either list makes the matrix impossible.' },
    { name: 'Value range', text: 'Values run from one to k.' },
    { name: 'Empty result', text: 'An impossible rule returns an empty matrix.' },
  ],
  patterns: [
    { name: 'Two orders', text: 'Rows and columns each follow their own topological order.' },
    { name: 'Position map', text: 'Each value’s row and column are looked up separately.' },
    { name: 'Cycle check', text: 'Kahn’s algorithm detects a cycle when not all nodes are placed.' },
  ],
};
