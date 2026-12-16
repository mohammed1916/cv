// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the staircase walk: start at a corner of a sorted grid and move one step at a time.

const SIMILAR = [
  { number: 74, title: 'Search a 2D Matrix', relation: 'similar_to', pattern: 'rows are sorted, so one search path can skip whole regions' },
  { number: 240, title: 'Search a 2D Matrix II', relation: 'variation_of', pattern: 'start at the top-right and move left or down' },
  { number: 1351, title: 'Count Negative Numbers in a Sorted Matrix', relation: 'similar_to', pattern: 'a sorted boundary lets one pointer cover a row or column' },
];

const CODE = `def leftmost_one_column(grid):
    rows, cols = grid.shape()
    row, col, best = 0, cols - 1, -1
    while row < rows and col >= 0:
        if grid.get(row, col) == 1:
            best = col
            col -= 1
        else:
            row += 1
    return best
`;

export const template = {
  category: 'Matrix',
  pattern: 'Staircase walk on a sorted grid',
  templateName: 'staircase-walk-sorted-grid',
  title: 'Leftmost one in a row-sorted binary matrix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query budget', text: 'Count each get call; the walk makes at most rows plus cols calls, so the budget is met by design.' },
    { name: 'Search target', text: 'Change the stop test to look for the first or last value that matches a threshold.' },
    { name: 'Corner choice', text: 'Start at the bottom-left when the sorting runs the other way.' },
  ],
  patterns: [
    { name: 'Discard a line', text: 'Each probe removes a whole row or column from consideration, so the walk never revisits cells.' },
    { name: 'Corner start', text: 'The top-right corner is the only cell where one comparison decides the next move.' },
    { name: 'Track the best', text: 'Record each hit and keep moving toward smaller columns for a better answer.' },
  ],
};
