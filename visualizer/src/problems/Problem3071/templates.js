// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `center_arm, stem, others = count_cell_values(grid)   # counts of 0, 1, 2 in each part
best = inf
for a in range(3):
    for b in range(3):
        if a != b:
            cost = (sum(center_arm.values()) - center_arm[a]) + (sum(stem.values()) - stem[b])
            best = min(best, cost)
return best
`;

export const template = {
  category: 'Array',
  pattern: 'Count arm and stem values, pick two best values',
  templateName: 'y-shape-count-pick',
  title: 'Minimum Operations to Write the Letter Y on a Grid',
  similarProblems: [
    { number: 2319, title: 'Check if Matrix Is X-Matrix', relation: 'similar_to', pattern: 'test the diagonal cells against the rest' },
    { number: 1572, title: 'Matrix Diagonal Sum', relation: 'similar_to', pattern: 'pick out a fixed shape of cells in a grid' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Different letter', text: 'Change which cells belong to the shape; the counting stays the same.' },
    { name: 'Bigger grids', text: 'Larger odd sizes only change the arm length and stem length.' },
  ],
  patterns: [
    { name: 'Split into two sets', text: 'Cells on the Y shape and cells off it.' },
    { name: 'Try each value pair', text: 'Pick one value for the shape and a different one outside, and take the cheapest.' },
  ],
};
