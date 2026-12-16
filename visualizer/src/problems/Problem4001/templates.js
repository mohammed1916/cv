// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pointer merge of sorted series: walk both by timestamp and combine values at each stamp.

const SIMILAR = [
  { number: 88, title: 'Merge Sorted Array', relation: 'similar_to', pattern: 'two sorted sequences merged in one pass' },
  { number: 21, title: 'Merge Two Sorted Lists', relation: 'similar_to', pattern: 'two pointers over sorted inputs' },
];

const CODE = `def aggregate_two_series(series1, series2):
    stamps = sorted(set(t for t, _ in series1) | set(t for t, _ in series2))
    a = dict(series1)
    b = dict(series2)
    out = []
    for t in stamps:
        out.append((t, a.get(t, 0) + b.get(t, 0)))
    return out
`;

export const template = {
  category: 'Sorting and Merging',
  pattern: 'Merge by key',
  templateName: 'merge-by-timestamp',
  title: 'Aggregate two time series',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Combine rule', text: 'Change how values at the same stamp are combined.' },
    { name: 'Missing values', text: 'Use a default when one series has no value at a stamp.' },
    { name: 'Order', text: 'Keep the output sorted by timestamp.' },
  ],
  patterns: [
    { name: 'Union of keys', text: 'Output every timestamp that appears in either series.' },
    { name: 'Lookup map', text: 'A map gives the value at each stamp in constant time.' },
    { name: 'Sorted output', text: 'Sort the stamps once for a stable answer.' },
  ],
};
