// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the shrinking-boundaries traversal: keep four edges of the unvisited region,
// read one edge at a time, and move that edge inward after reading it.

const SIMILAR = [
  { number: 59, title: 'Spiral Matrix II', relation: 'variation_of', pattern: 'the same four shrinking edges, but the cells are filled with values instead of read' },
  { number: 885, title: 'Spiral Matrix III', relation: 'similar_to', pattern: 'walk outward in a spiral from a start cell, with a step length that grows after every two turns' },
  { number: 48, title: 'Rotate Image', relation: 'similar_to', pattern: 'process the matrix in concentric rings, moving four cells at a time from the outer ring inward' },
];

const CODE = `def spiral_order(matrix):
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    result = []
    while top <= bottom and left <= right:
        for col in range(left, right + 1):
            result.append(matrix[top][col])
        top += 1
        for row in range(top, bottom + 1):
            result.append(matrix[row][right])
        right -= 1
        if top <= bottom:
            for col in range(right, left - 1, -1):
                result.append(matrix[bottom][col])
            bottom -= 1
        if left <= right:
            for row in range(bottom, top - 1, -1):
                result.append(matrix[row][left])
            left += 1
    return result
`;

export const template = {
  category: 'Arrays',
  pattern: 'Shrinking boundaries',
  templateName: 'shrinking-boundaries',
  title: 'Spiral matrix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Fill instead of read', text: 'Write a counter or generated value into each visited cell instead of appending the stored value; the boundary updates stay the same.' },
    { name: 'Direction or start point', text: 'Start at a different cell or spiral outward from the centre; the edges change, but each step still moves one side and shrinks or grows the walk.' },
    { name: 'Rotation of the matrix', text: 'Rotate or transpose the matrix first, or walk the rings directly, when the traversal must end in a different layout.' },
  ],
  patterns: [
    { name: 'Four edges, one at a time', text: 'Each side is read completely before its boundary moves inward, so every cell is taken exactly once.' },
    { name: 'Guard the last row or column', text: 'After the top and right edges are read, the bottom and left edges are read only if they still lie inside the region, which prevents a single leftover line from being counted twice.' },
    { name: 'Loop on the region, not the count', text: 'The loop condition checks that the boundaries still enclose a cell, so the same code handles square, wide and tall matrices.' },
  ],
};
