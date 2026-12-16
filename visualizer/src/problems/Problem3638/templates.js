// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a left-to-right DP over segment ends, where a monotonic stack tracks the heaviest parcel in each run.

const SIMILAR = [
  { number: 739, title: 'Daily Temperatures', relation: 'similar_to', pattern: 'monotonic stack tracks the nearest larger value to the left' },
  { number: 503, title: 'Next Greater Element II', relation: 'similar_to', pattern: 'monotonic stack answers the largest value seen in a window' },
];

const CODE = `def max_balanced_shipments(weights):
    n = len(weights)
    best = [0] * (n + 1)                 # best[i]: most shipments within the first i parcels
    for end in range(1, n + 1):
        best[end] = best[end - 1]        # leave parcel end-1 out
        peak = 0
        for start in range(end - 1, -1, -1):
            peak = max(peak, weights[start])
            if weights[end - 1] < peak and end - start >= 2:
                best[end] = max(best[end], best[start] + 1)
    return best[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Segment DP with a running maximum',
  templateName: 'segment-running-max-dp',
  title: 'Maximum balanced shipments',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Segment rule', text: 'Change the test on the last value when a segment must end differently.' },
    { name: 'Faster form', text: 'A monotonic stack can replace the inner loop when the input is large.' },
  ],
  patterns: [
    { name: 'Best prefix', text: 'Each prefix keeps the best count found so far, so later segments reuse it.' },
    { name: 'Running maximum', text: 'The heaviest parcel in a segment is tracked as the segment grows.' },
  ],
};
