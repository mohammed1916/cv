// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the colour-parity check: a knight always changes square colour, so the parity of moves is fixed.

const SIMILAR = [
  { number: 1197, title: 'Minimum Knight Moves', relation: 'similar_to', pattern: 'knight moves on a board, with a shortest-path search' },
  { number: 2510, title: 'Check if There is a Path With Equal Costs', relation: 'similar_to', pattern: 'parity or colour decides reachability' },
];

const CODE = `def even_knight_moves(start, target):
    # a knight move always changes the colour of the square, so the parity of the moves is fixed
    colour = lambda cell: (cell[0] + cell[1]) % 2
    if start == target:
        return True
    return colour(start) == colour(target)
`;

export const template = {
  category: 'Math',
  pattern: 'Colour parity',
  templateName: 'colour-parity-check',
  title: 'Even number of knight moves',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Piece', text: 'Change the colour test to the move pattern of another piece.' },
    { name: 'Move count', text: 'Test the required parity of the move count instead of the cells.' },
    { name: 'Board', text: 'Keep the same parity rule on any board size.' },
  ],
  patterns: [
    { name: 'Colour invariant', text: 'Each move flips the colour, so parity of moves is fixed.' },
    { name: 'Start equals target', text: 'Zero moves is always an even count.' },
    { name: 'Constant time', text: 'The answer needs no search.' },
  ],
};
