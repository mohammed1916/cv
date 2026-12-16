// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks arrivals in day order and keeps an arrival only when its type still fits the limit in the trailing window.

const SIMILAR = [
  { number: 239, title: 'Sliding Window Maximum', relation: 'similar_to', pattern: 'a trailing window moves forward with the day' },
  { number: 1438, title: 'Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit', relation: 'similar_to', pattern: 'window rule checked as the right end advances' },
];

const CODE = `from collections import deque, Counter

def min_discards(arrivals, limit, window):
    kept = deque()                       # (day, type) of kept arrivals
    counts = Counter()
    discards = 0
    for day, kind in arrivals:
        while kept and kept[0][0] <= day - window:
            _, old = kept.popleft()      # drop arrivals that left the window
            counts[old] -= 1
        if counts[kind] < limit:
            kept.append((day, kind))
            counts[kind] += 1
        else:
            discards += 1
    return discards
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Trailing window with per-type limit',
  templateName: 'trailing-window-limit',
  title: 'Minimum discards to balance inventory',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'Change the window length or measure it by count rather than by day.' },
    { name: 'Limit', text: 'Use a per-type limit table when each type has its own cap.' },
  ],
  patterns: [
    { name: 'Expire then admit', text: 'Old arrivals leave the window before the new one is tested.' },
    { name: 'Keep when it fits', text: 'An arrival that fits the window is kept as the scan goes, and the rest are discarded.' },
  ],
};
