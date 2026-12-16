// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the root-range method: a value is a k-th power exactly when its k-th root is an integer.

const SIMILAR = [
  { number: 1479, title: 'Sum of Two Integers', relation: 'similar_to', pattern: 'integer arithmetic checks on a range' },
  { number: 69, title: 'Sqrt(x)', relation: 'similar_to', pattern: 'integer root found by binary search' },
];

const CODE = `def count_kth_roots(l, r, k):
    def int_root_floor(x):
        lo, hi = 0, 1
        while hi ** k <= x:
            hi *= 2
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if mid ** k <= x:
                lo = mid
            else:
                hi = mid - 1
        return lo
    return int_root_floor(r) - int_root_floor(l - 1)
`;

export const template = {
  category: 'Math',
  pattern: 'Integer roots in a range',
  templateName: 'integer-root-range',
  title: 'Count k-th roots in a range',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Root degree', text: 'Change k to the required power or root.' },
    { name: 'Inclusive ends', text: 'Subtract the count below the lower bound to make the range inclusive.' },
    { name: 'Overflow', text: 'Stop the doubling early when the power passes the bound.' },
  ],
  patterns: [
    { name: 'Floor root', text: 'Binary search finds the largest integer root not above x.' },
    { name: 'Prefix difference', text: 'Answer a range as the count up to r minus the count up to l minus one.' },
    { name: 'Special case', text: 'Degree one makes every integer a root, so handle it first.' },
  ],
};
