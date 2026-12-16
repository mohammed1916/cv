// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a colour parity check: each square's colour depends on the parity of its row plus its column.

export const template = {
  category: 'Math',
  pattern: 'Parity of coordinates',
  templateName: 'coordinate-parity-colour',
  title: 'Check if two chessboard squares have the same colour',
  similarProblems: [
    { number: 1025, title: 'Divisor Game', relation: 'similar_to', pattern: 'a small parity rule decides the outcome' },
    { number: 1603, title: 'Design Parking System', relation: 'similar_to', pattern: 'a simple rule over coordinates' },
  ],
  code: `def same_colour(a, b):
    # a square is dark when the sum of its row and column index is odd
    def colour(square):
        col = ord(square[0]) - ord("a")
        row = int(square[1]) - 1
        return (row + col) % 2
    return colour(a) == colour(b)
`,
  commonChanges: [
    { name: 'Board size', text: 'The parity rule works for any square board with the same index mapping.' },
  ],
  patterns: [
    { name: 'Parity sum', text: 'Two squares match when their coordinate sums have the same parity.' },
  ],
};
