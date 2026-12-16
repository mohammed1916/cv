// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy pick: keep the best y per x, then take the three best x values.

const SIMILAR = [
  { number: 1831, title: 'Maximum Transaction Each Day', relation: 'similar_to', pattern: 'keep the best row per group' },
  { number: 1388, title: 'Pizza With 3n Slices', relation: 'similar_to', pattern: 'take the largest values under a distinct-group rule' },
];

const CODE = `def max_y_sum_distinct_x(xs, ys):
    best = {}
    for x, y in zip(xs, ys):
        best[x] = max(best.get(x, float("-inf")), y)
    top = sorted(best.values(), reverse=True)[:3]
    return sum(top) if len(top) == 3 else -1
`;

export const template = {
  category: 'Greedy',
  pattern: 'Best per key, then top three',
  templateName: 'best-per-key-top',
  title: 'Sum of best y values for three distinct x values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group count', text: 'Change the number of chosen groups when the question asks for more or fewer.' },
    { name: 'Aggregate', text: 'Use a minimum or a sum per key when the rule differs.' },
    { name: 'Missing', text: 'Return the required fallback when fewer than three keys exist.' },
  ],
  patterns: [
    { name: 'Best per key', text: 'Each x value keeps only its best y.' },
    { name: 'Distinct groups', text: 'Choosing from distinct keys is the same as taking the top values per key.' },
  ],
};
