// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 3206, title: "Alternating Groups I", relation: "similar_to", pattern: "alternating idea with a fixed window of three" },
  { number: 978, title: "Longest Turbulent Subarray", relation: "similar_to", pattern: "run lengths of an alternating pattern" },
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
    { name: "Window size", text: "Change k; a group counts when the current alternating run reaches at least k." },
    { name: "Circle wrap", text: "Extend the array by k-1 items so groups crossing the end are counted once." },
    { name: "Count rule", text: "Count each start once, so stop counting starts beyond the original length." },
  ],
  patterns: [
    { name: "Run length", text: "Track the length of the current alternating run." },
    { name: "Extended array", text: "Appending the first k-1 colours makes the circle a straight line." },
  ],
};
