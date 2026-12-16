// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tests each integer grid point and sums the signal from every tower in range.

const SIMILAR = [
  { number: 1453, title: 'Maximum Number of Darts Inside of a Circular Dartboard', relation: 'similar_to', pattern: 'test candidate points and count those inside range' },
];

const CODE = `def best_coordinate(towers, radius):
    best_quality = -1
    best_point = [0, 0]
    for x in range(0, 51):
        for y in range(0, 51):
            quality = 0
            for tx, ty, q in towers:
                d2 = (x - tx) ** 2 + (y - ty) ** 2
                if d2 <= radius * radius:
                    d = d2 ** 0.5
                    quality += int(q / (1 + d))
            if quality > best_quality or (quality == best_quality and [x, y] < best_point):
                best_quality = quality
                best_point = [x, y]
    return best_point
`;

export const template = {
  category: 'Geometry',
  pattern: 'Candidate grid points with a score',
  templateName: 'grid-point-score',
  title: 'Coordinate with the maximum network quality',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Coordinate range', text: 'Change the scan bounds to the coordinate range the statement allows.' },
    { name: 'Score', text: 'Replace the contribution formula with the statement rule.' },
    { name: 'Tie break', text: 'Keep the lexicographic order on ties, as the statement asks.' },
  ],
  patterns: [
    { name: 'Enumerate candidates', text: 'Only integer points in range can be the best point.' },
    { name: 'Sum contributions', text: 'Each source adds its effect to every candidate it reaches.' },
    { name: 'Compare with ties', text: 'Keep the best score and the smallest point among equal scores.' },
  ],
};
