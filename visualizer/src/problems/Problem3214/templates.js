// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the year-over-year growth: compare each year with the one before, then round the percentage.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a pass that uses the previous value' },
];

const CODE = `# Sketch in Python: rows are (year, amount), sorted by year.
def growth_rates(rows):
    out = []
    for (y0, a0), (y1, a1) in zip(rows, rows[1:]):
        rate = round((a1 - a0) * 100 / a0, 2) if a0 else None
        out.append((y1, rate))
    return out
`;

export const template = {
  category: 'SQL',
  pattern: 'Compare each row with the previous one',
  templateName: 'previous-row-growth',
  title: 'Year on year growth rate',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Baseline', text: 'Compare with the first year instead of the previous year when the statement asks for that.' },
    { name: 'Rounding', text: 'Change the number of decimal places to the statement rule.' },
  ],
  patterns: [
    { name: 'Lag comparison', text: 'Each row is compared with the row before it.' },
    { name: 'Zero guard', text: 'A zero baseline needs a separate result.' },
  ],
};
