// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sweep over strips: union length of intervals per strip, then a binary search on the height.

const SIMILAR = [
  { number: 850, title: 'Rectangle Area II', relation: 'variation_of', pattern: 'sweep the plane and sum the union of vertical spans' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'merge overlapping spans so each point counts once' },
];

const CODE = `def union_length(spans):
    # spans: list of (start, end); overlapping parts count once
    total, cur_s, cur_e = 0, None, None
    for s, e in sorted(spans):
        if cur_e is None or s > cur_e:
            if cur_e is not None:
                total += cur_e - cur_s
            cur_s, cur_e = s, e
        else:
            cur_e = max(cur_e, e)
    if cur_e is not None:
        total += cur_e - cur_s
    return total
`;

export const template = {
  category: 'Geometry',
  pattern: 'Union length in a sweep',
  templateName: 'sweep-union-length',
  title: 'Length covered by overlapping spans',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Dimension', text: 'Change the span source when the sweep runs along another axis.' },
    { name: 'Split point', text: 'Binary search on the split height, using the union width at each strip.' },
    { name: 'Precision', text: 'Keep the search tolerance in step with the required output precision.' },
  ],
  patterns: [
    { name: 'Merge then measure', text: 'Merged spans give the covered length without double counting.' },
    { name: 'Search the split', text: 'The area below a height grows monotonically, so binary search finds the half-way point.' },
  ],
};
