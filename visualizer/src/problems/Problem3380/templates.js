// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a point check: for each pair of points that form a corner, test whether the rectangle has no point inside.

export const template = {
  category: 'Geometry',
  pattern: 'Corner pairs and an empty test',
  templateName: 'rectangle-empty-check',
  title: 'Maximum area rectangle with point constraints I',
  similarProblems: [
    { number: 223, title: 'Rectangle Area', relation: 'similar_to', pattern: 'coordinates decide the rectangle' },
    { number: 149, title: 'Max Points on a Line', relation: 'similar_to', pattern: 'a pass over point pairs' },
  ],
  code: `def max_empty_rectangle(points):
    pts = [tuple(p) for p in points]
    best = -1
    n = len(pts)
    for i in range(n):
        for j in range(n):
            x1, y1 = pts[i]
            x2, y2 = pts[j]
            if x1 < x2 and y1 < y2:
                inside = any(x1 <= x <= x2 and y1 <= y <= y2 and (x, y) not in ((x1, y1), (x2, y2))
                             for x, y in pts)
                if not inside:
                    best = max(best, (x2 - x1) * (y2 - y1))
    return best
`,
  commonChanges: [
    { name: 'Rectangle rule', text: 'Change the containment test when boundary points count differently.' },
  ],
  patterns: [
    { name: 'Corner pairs', text: 'A rectangle is set by two opposite corners, so test corner pairs.' },
  ],
};
