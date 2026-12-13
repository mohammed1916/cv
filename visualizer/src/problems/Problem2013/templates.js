// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counting store keyed by coordinates: add points with multiplicities, then for a query point
// walk the stored points on one diagonal and multiply the counts of the two remaining corners.

const SIMILAR = [
  { number: 170, title: 'Two Sum III - Data structure design', relation: 'variation_of', pattern: 'a design class stores values in a map so each query is answered from counts' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a stored value is looked up by its complement in constant time' },
  { number: 447, title: 'Number of Boomerangs', relation: 'similar_to', pattern: 'count pairs sharing a key with a per-key frequency table' },
];

const CODE = `class DetectSquares:
    def __init__(self):
        self.counts = {}

    def add(self, point):
        key = tuple(point)
        self.counts[key] = self.counts.get(key, 0) + 1

    def count(self, point):
        qx, qy = point
        total = 0
        for (px, py), c in self.counts.items():
            if px == qx or abs(px - qx) != abs(py - qy):
                continue
            total += c * self.counts.get((px, qy), 0) * self.counts.get((qx, py), 0)
        return total
`;

export const template = {
  category: 'Design',
  pattern: 'Counted points, then diagonal completion lookup',
  templateName: 'counted-point-store',
  title: 'Detect squares',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query shape', text: 'Change the shape rule (rectangle, axis-aligned square, any square) and the set of corners that must exist changes with it; the store stays the same.' },
    { name: 'Duplicates', text: 'Keep a multiplicity per point, as this template does, so repeated additions multiply the count instead of being ignored.' },
    { name: 'Removal', text: 'Support removing a point by decreasing its count and deleting the key at zero, so stale points never contribute to later queries.' },
  ],
  patterns: [
    { name: 'Store counts, not lists', text: 'A map from coordinates to multiplicity answers "how many copies exist here" in constant time, which is all the query needs.' },
    { name: 'Fix one diagonal', text: 'Given the query corner, each stored point on a valid diagonal determines the other two corners, so the search is over stored points only.' },
    { name: 'Multiply the completions', text: 'The number of squares through a diagonal is the product of the counts of the three other corners, so duplicates are handled automatically.' },
  ],
};
