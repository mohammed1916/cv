// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a bound intersection: the first value must lie in an interval set by each position.

const SIMILAR = [
  { number: 2256, title: 'Minimum Average Difference', relation: 'similar_to', pattern: 'running totals and a check at each position' },
  { number: 2569, title: 'Handling Sum Queries After Update', relation: 'similar_to', pattern: 'shift and bound per index' },
];

const CODE = `def count_copies(original, bounds):
    # a copy keeps the same differences, so each value is first + offset
    offsets = [0]
    for i in range(1, len(original)):
        offsets.append(offsets[-1] + original[i] - original[i - 1])
    lo, hi = float("-inf"), float("inf")
    for off, (low, high) in zip(offsets, bounds):
        lo = max(lo, low - off)
        hi = min(hi, high - off)
    return max(0, hi - lo + 1) if lo != float("-inf") else 0
`;

export const template = {
  category: 'Array',
  pattern: 'Shift and intersect bounds',
  templateName: 'shift-intersect-bounds',
  title: 'Count copies that fit per-position bounds',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bounds', text: 'Change the bound pairs when each position has its own range.' },
    { name: 'Offsets', text: 'Change the offset rule when a copy uses a different transformation.' },
    { name: 'Empty', text: 'Return zero when the bounds have no common first value.' },
  ],
  patterns: [
    { name: 'Common shift', text: 'Differences are fixed, so one unknown value shifts the whole copy.' },
    { name: 'Intersect intervals', text: 'Each position narrows the same interval of possible first values.' },
  ],
};
