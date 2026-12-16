// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the best-by-key scan: compare each rectangle by its diagonal first, then by its area.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a single scan keeps the best candidate so far' },
];

const CODE = `def max_area_of_longest_diagonal(dimensions):
    best_diag, best_area = -1, 0
    for length, width in dimensions:
        diag = length * length + width * width      # squared diagonal avoids a root
        area = length * width
        if diag > best_diag or (diag == best_diag and area > best_area):
            best_diag, best_area = diag, area
    return best_area
`;

export const template = {
  category: 'Scanning',
  pattern: 'Best by ordered keys',
  templateName: 'best-by-key-scan',
  title: 'Maximum area of longest diagonal rectangle',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Primary key', text: 'Change the first comparison to the measure the question ranks by.' },
    { name: 'Tie break', text: 'Change the second comparison when ties use a different value.' },
  ],
  patterns: [
    { name: 'Squared measure', text: 'Compare squared lengths to avoid square roots.' },
    { name: 'Lexicographic best', text: 'Update only when the pair of keys is better in order.' },
  ],
};
