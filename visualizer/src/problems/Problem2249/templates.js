// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans the bounding box of all circles and tests each integer point against every circle.

const SIMILAR = [
  { number: 223, title: 'Rectangle Area', relation: 'similar_to', pattern: 'bounding box and overlap of axis-aligned shapes' },
  { number: 1401, title: 'Circle and Rectangle Overlapping', relation: 'similar_to', pattern: 'test a shape against a circle with squared distance' },
];

const CODE = `function countLatticePoints(circles) {
  const loX = Math.min(...circles.map(([x, , r]) => x - r))
  const hiX = Math.max(...circles.map(([x, , r]) => x + r))
  const loY = Math.min(...circles.map(([, y, r]) => y - r))
  const hiY = Math.max(...circles.map(([, y, r]) => y + r))
  let count = 0
  for (let y = loY; y <= hiY; y++) {
    for (let x = loX; x <= hiX; x++) {
      if (circles.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r)) count++
    }
  }
  return count
}`;

export const template = {
  category: 'Geometry',
  pattern: 'Scan the bounding box with a squared-distance test',
  templateName: 'geometry-box-scan',
  title: 'Count lattice points inside a circle',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Boundary included', text: 'The test uses <= so points on a circle edge count.' },
    { name: 'Squared distance', text: 'Compare squared distance to r squared to avoid square roots.' },
    { name: 'Overlap', text: 'A point inside several circles is counted once, because the test is an any-check.' },
  ],
  patterns: [
    { name: 'Bounding box', text: 'Only integer points inside the box around all circles need testing.' },
    { name: 'Any circle covers the point', text: 'The point counts when at least one circle contains it.' },
    { name: 'Integer coordinates', text: 'Every candidate is an integer pair, so the scan is exact.' },
  ],
};
