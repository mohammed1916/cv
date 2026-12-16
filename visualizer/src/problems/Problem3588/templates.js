// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a triangle area check: a side on a horizontal or vertical line gives twice the area as side times height.

const SIMILAR = [
  { number: 812, title: 'Largest Triangle Area', relation: 'similar_to', pattern: 'triangle area from coordinates' },
  { number: 149, title: 'Max Points on a Line', relation: 'similar_to', pattern: 'a determinant test on coordinates' },
];

const CODE = `def max_triangle_area(points):
    best = 0
    for i in range(len(points)):
        for j in range(i + 1, len(points)):
            (x1, y1), (x2, y2) = points[i], points[j]
            if y1 == y2:
                base = abs(x1 - x2)
                for k in range(len(points)):
                    if points[k][1] != y1:
                        best = max(best, base * abs(points[k][1] - y1))
            if x1 == x2:
                base = abs(y1 - y2)
                for k in range(len(points)):
                    if points[k][0] != x1:
                        best = max(best, base * abs(points[k][0] - x1))
    return best
`;

export const template = {
  category: 'Geometry',
  pattern: 'Base on a line, height from the third point',
  templateName: 'base-height-area',
  title: 'Largest triangle with a side on a grid line',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Side rule', text: 'Change the side test when the base can be any segment.' },
    { name: 'Output', text: 'Change the scale when the answer is the area rather than twice the area.' },
    { name: 'Degenerate', text: 'Skip points on the base line so the area is not zero by accident.' },
  ],
  patterns: [
    { name: 'Base and height', text: 'A grid-aligned base gives the height straight from one coordinate.' },
    { name: 'Check both axes', text: 'Horizontal and vertical bases are checked separately.' },
  ],
};
