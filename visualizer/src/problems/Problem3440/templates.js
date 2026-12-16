// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a gap scan: remove one item, then measure the longest free stretch that remains.

const SIMILAR = [
  { number: 1326, title: 'Minimum Number of Taps to Open to Water a Garden', relation: 'similar_to', pattern: 'gaps between covered spans, found in one pass' },
  { number: 452, title: 'Minimum Number of Arrows to Burst Balloons', relation: 'similar_to', pattern: 'sort the spans and read off the gaps and overlaps' },
];

const CODE = `def longest_free_after_move(starts, ends, horizon):
    # meetings are sorted, non-overlapping [start, end) pairs inside [0, horizon]
    def gaps(ms):
        out, prev = [], 0
        for s, e in ms:
            out.append(s - prev)
            prev = e
        out.append(horizon - prev)
        return out

    best = 0
    meetings = list(zip(starts, ends))
    for i in range(len(meetings)):
        rest = meetings[:i] + meetings[i + 1:]
        best = max(best, max(gaps(rest)))
    return best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Remove one, measure the gaps',
  templateName: 'remove-one-gap-scan',
  title: 'Longest free stretch after moving one meeting',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Moves allowed', text: 'Change how many items may be moved to match the rule.' },
    { name: 'Gap rule', text: 'Change the gap list when a boundary or buffer must be kept.' },
    { name: 'Fit test', text: 'Check the moved item fits a gap before counting it.' },
  ],
  patterns: [
    { name: 'Gaps between items', text: 'The free time is the list of gaps between consecutive items.' },
    { name: 'Try each removal', text: 'Each item is tried once, which keeps the check easy to follow.' },
  ],
};
