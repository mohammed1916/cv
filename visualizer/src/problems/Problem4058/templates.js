// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix and suffix best: track the best prefix and suffix sums, then combine them at each cut point.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'best running sum with a reset' },
  { number: 918, title: 'Maximum Sum Circular Subarray', relation: 'similar_to', pattern: 'best sum from prefix and suffix' },
];

const CODE = `def max_pulse_after_rotation(a):
    n = len(a)
    best = None
    for k in range(n):
        rotated = a[k:] + a[:k]
        value = sum(i * v for i, v in enumerate(rotated))
        best = value if best is None else max(best, value)
    return best
`;

export const template = {
  category: 'Arrays',
  pattern: 'Best cut point',
  templateName: 'prefix-suffix-cut',
  title: 'Maximum pulse value after one subarray rotation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rotation', text: 'Change the rotated segment to the one the task defines.' },
    { name: 'Pulse', text: 'Change the weighting used for each position.' },
    { name: 'Incremental', text: 'Update the value from the previous cut instead of recomputing it.' },
  ],
  patterns: [
    { name: 'Prefix values', text: 'Prefix sums give the value of each cut quickly.' },
    { name: 'Cut point', text: 'Each cut point combines a prefix and a suffix.' },
    { name: 'Best overall', text: 'Keep the maximum across cut points.' },
  ],
};
