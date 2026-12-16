// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the monotone search: the largest size that fits is found by binary search over a sorted list.

const SIMILAR = [
  { number: 704, title: 'Binary Search', relation: 'similar_to', pattern: 'search a sorted list for the last value that still passes a test' },
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search over the answer when a feasibility check is monotone' },
];

const CODE = `def max_font_size(text, sizes, w, h, fits):
    lo, hi = 0, len(sizes) - 1
    ans = -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if fits(text, sizes[mid], w, h):   # bigger sizes never fit if this one fails
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return sizes[ans] if ans >= 0 else -1
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Largest value that passes a monotone test',
  templateName: 'binary-search-last-pass',
  title: 'Largest size that still fits a sentence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Test direction', text: 'Flip the comparison when the test passes for small values and fails for large ones.' },
    { name: 'Smallest instead', text: 'Keep the first passing index and move the upper bound when the smallest value is wanted.' },
    { name: 'Test cost', text: 'If the test is expensive, the same search still needs only a logarithmic number of tests.' },
  ],
  patterns: [
    { name: 'Monotone test', text: 'Once a size fails, every larger size fails, so one side of the list can be dropped.' },
    { name: 'Remember the last pass', text: 'Record the best passing index, since the loop ends after the bounds cross.' },
    { name: 'Log number of tests', text: 'Each step halves the candidates, so the test runs about log of the list length.' },
  ],
};
