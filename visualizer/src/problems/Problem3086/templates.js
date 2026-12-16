// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the window over one-positions: the cost of gathering k ones is the spread of the chosen positions around their median.

const SIMILAR = [
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'sliding window with a running cost' },
];

const CODE = `def min_moves(binary, k):
    ones = [i for i, ch in enumerate(binary) if ch == "1"]
    if k == 0:
        return 0
    best = float("inf")
    for i in range(len(ones) - k + 1):
        window = ones[i : i + k]
        mid = window[len(window) // 2]
        # moves: distance of each one to the middle one, minus the fixed offsets
        cost = sum(abs(p - mid) for p in window)
        best = min(best, cost)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Window over sorted positions',
  templateName: 'window-median-cost',
  title: 'Minimum moves to pick K ones',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Move rule', text: 'Change the cost formula when a move has a different effect.' },
    { name: 'Targets', text: 'Change the window to the positions allowed by the statement.' },
  ],
  patterns: [
    { name: 'Median anchor', text: 'The cost of gathering points is smallest around their median.' },
    { name: 'Sorted positions', text: 'Positions are already sorted, so windows are contiguous.' },
  ],
};
