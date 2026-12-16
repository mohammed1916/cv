// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid walk: follow the moves in order and track the cell index in a flat grid.

export const template = {
  category: 'Simulation',
  pattern: 'Walk a grid one move at a time',
  templateName: 'grid-move-simulation',
  title: 'Snake in matrix',
  similarProblems: [
    { number: 657, title: 'Robot Return to Origin', relation: 'similar_to', pattern: 'apply each move to a position and check the end' },
    { number: 999, title: 'Available Captures for Rook', relation: 'similar_to', pattern: 'step in four directions from a start cell' },
  ],
  code: `def final_position(n, commands):
    moves = {"UP": -n, "DOWN": n, "LEFT": -1, "RIGHT": 1}
    pos = 0
    for command in commands:
        # a flat index works because cell (r, c) is r * n + c
        pos += moves[command]
    return pos
`,
  commonChanges: [
    { name: 'Move set', text: 'Add or change the direction table; the index update stays the same.' },
    { name: 'Boundary', text: 'Check the new index before applying a move when the path must stay inside.' },
  ],
  patterns: [
    { name: 'Flat index', text: 'Map two dimensions to one index so each move is a single addition.' },
  ],
};
