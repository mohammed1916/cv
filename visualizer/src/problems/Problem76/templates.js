// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sliding window method: grow the window to the right until it covers every required character,
// then shrink it from the left while it still covers them, keeping the shortest covering window.

const SIMILAR = [
  { number: 567, title: 'Permutation in String', relation: 'variation_of', pattern: 'a fixed-size window must match exact character counts instead of covering them' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'expand the right end and shrink the left end while a window condition holds' },
  { number: 209, title: 'Minimum Size Subarray Sum', relation: 'similar_to', pattern: 'shrink from the left while the window still meets the target, tracking the shortest length' },
];

const CODE = `def min_window(s, t):
    if not s or not t:
        return ""
    need = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    required = len(need)
    have = {}
    formed = 0
    left = 0
    best = None
    for right, ch in enumerate(s):
        have[ch] = have.get(ch, 0) + 1
        if need.get(ch) == have[ch]:
            formed += 1
        while left <= right and formed == required:
            if best is None or right - left + 1 < len(best):
                best = s[left:right + 1]
            drop = s[left]
            have[drop] -= 1
            if drop in need and have[drop] < need[drop]:
                formed -= 1
            left += 1
    return best if best is not None else ""
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Shortest window that covers a requirement',
  templateName: 'covering-sliding-window',
  title: 'Minimum window substring',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Requirement form', text: 'Change how coverage is counted: exact counts, at-least counts, or a set of distinct characters. Only the satisfied test changes.' },
    { name: 'Window objective', text: 'Keep the shortest window, the longest valid window, or the count of valid windows. The shrink rule decides which one is kept.' },
    { name: 'Fixed length', text: 'When the window size is fixed, slide it one step at a time and drop the element leaving the window instead of shrinking on a condition.' },
  ],
  patterns: [
    { name: 'Grow until valid, then shrink', text: 'Extend the right end until the window meets the requirement, then shrink from the left to find the tightest valid window.' },
    { name: 'Track a count of met requirements', text: 'Keep a counter of satisfied requirements so validity is checked in constant time instead of rescanning the window.' },
    { name: 'Each pointer moves forward only', text: 'Both ends only move right, so each character enters and leaves the window at most once and the scan runs in linear time.' },
  ],
};
