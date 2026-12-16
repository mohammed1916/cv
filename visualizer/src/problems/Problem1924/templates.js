// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the minimal enclosing circle: try the circle through two points, then through three when needed.

const SIMILAR = [
  { number: 587, title: 'Erect the Fence', relation: 'similar_to', pattern: 'convex hull of points, then the hull defines the boundary' },
  { number: 149, title: 'Max Points on a Line', relation: 'similar_to', pattern: 'geometric tests on pairs of points with exact arithmetic' },
];

const CODE = `import math

def circumcircle(a, b, c):
    bx, by = b[0] - a[0], b[1] - a[1]
    cx, cy = c[0] - a[0], c[1] - a[1]
    d = 2 * (bx * cy - by * cx)
    if abs(d) < 1e-12:                 # collinear: the widest pair is the diameter
        p, q = max([(a, b), (a, c), (b, c)], key=lambda pq: math.dist(pq[0], pq[1]))
        return (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, math.dist(p, q) / 2
    b2 = bx * bx + by * by
    c2 = cx * cx + cy * cy
    ux = (cy * b2 - by * c2) / d
    uy = (bx * c2 - cx * b2) / d
    cxr, cyr = a[0] + ux, a[1] + uy
    return cxr, cyr, math.dist((cxr, cyr), a)
`;

export const template = {
  category: 'Computational Geometry',
  pattern: 'Circle from two or three points',
  templateName: 'circle-from-points',
  title: 'Smallest circle that holds a set of points',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Point count', text: 'Test each pair as a diameter and each triple as a circumcircle, then keep the smallest that holds all points.' },
    { name: 'Precision', text: 'Use a tolerance for the zero-determinant test so nearly collinear points are handled.' },
    { name: 'Output format', text: 'Return the centre and radius, or only the area, depending on the answer required.' },
  ],
  patterns: [
    { name: 'Diameter first', text: 'A pair of points defines the smallest possible circle through them.' },
    { name: 'Circumcircle for triples', text: 'Three non-collinear points fix one circle, which can only be needed when the pair circles fail.' },
    { name: 'Check containment', text: 'A candidate circle is valid only when every point lies inside it.' },
  ],
};
