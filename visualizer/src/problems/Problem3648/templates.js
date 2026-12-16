// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template splits the grid into blocks: each sensor covers a block of fixed size, so the count is a ceiling per axis.

const SIMILAR = [
  { number: 1716, title: 'Calculate Money in Leetcode Bank', relation: 'similar_to', pattern: 'ceiling and block arithmetic on counts' },
  { number: 2134, title: 'Minimum Swaps to Group All 1s Together II', relation: 'similar_to', pattern: 'fixed-size window or block sizing on a circle' },
];

const CODE = `def min_sensors(rows, cols, k):
    block = 2 * k + 1                    # side of the square one sensor covers
    per_row = -(-rows // block)          # ceiling division along rows
    per_col = -(-cols // block)          # ceiling division along columns
    return per_row * per_col
`;

export const template = {
  category: 'Math',
  pattern: 'Block covering with ceilings',
  templateName: 'block-cover-ceiling',
  title: 'Minimum sensors to cover grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Coverage shape', text: 'Change the block size when a sensor covers a different shape.' },
    { name: 'Edges', text: 'Check whether a cover may extend past the grid edge; the ceiling handles that case.' },
  ],
  patterns: [
    { name: 'Separate axes', text: 'Rows and columns can be covered independently because the block is a rectangle.' },
    { name: 'Ceiling count', text: 'Any partial block still needs one sensor, so the count rounds up.' },
  ],
};
