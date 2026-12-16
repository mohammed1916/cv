// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the circular window run: track the alternating run length and count windows of size k that stay alternating.

const SIMILAR = [
  { number: 3206, title: 'Alternating Groups I', relation: 'variation_of', pattern: 'circular neighbours checked over a longer window' },
];

const CODE = `def count_alternating_windows(colors, k):
    n = len(colors)
    # extend the array by k - 1 items to handle the circular wrap
    ext = colors + colors[: k - 1]
    count = 0
    run = 1
    for i in range(1, len(ext)):
        if ext[i] != ext[i - 1]:
            run += 1
        else:
            run = 1
        if i >= k - 1 and run >= k and i - k + 1 < n:
            count += 1
    return count
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Circular run with a window length',
  templateName: 'circular-run-window',
  title: 'Alternating groups II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window length', text: 'Change the window size k to the value in the statement.' },
    { name: 'Counting', text: 'Count only windows that start at a chosen index when the question needs that.' },
  ],
  patterns: [
    { name: 'Unroll the circle', text: 'Repeat the first k - 1 items at the end to scan windows without modulo.' },
    { name: 'Run length', text: 'A run of at least k alternating items gives one window per start.' },
  ],
};
