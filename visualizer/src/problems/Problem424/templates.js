// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sliding window that grows on the right and shrinks on the left
// while the window needs more replacements than allowed; the window size is tracked by its best value.

const SIMILAR = [
  { number: 340, title: 'Longest Substring with At Most K Distinct Characters', relation: 'variation_of', pattern: 'the window is valid while a count of distinct letters stays within a limit' },
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'grow the window right and shrink left when a validity rule breaks' },
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'a window may absorb up to k exceptions, so shrink only when that budget is exceeded' },
];

const CODE = `def character_replacement(s, k):
    counts = {}
    left = 0
    max_count = 0
    best = 0
    for right in range(len(s)):
        counts[s[right]] = counts.get(s[right], 0) + 1
        max_count = max(max_count, counts[s[right]])
        while (right - left + 1) - max_count > k:
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Grow right, shrink left while the window is invalid',
  templateName: 'variable-sliding-window',
  title: 'Longest repeating character replacement',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Validity rule', text: 'Replace the shrink condition with the problem rule (distinct count, budget of exceptions, or repeated letters); the grow and record steps stay the same.' },
    { name: 'Tracked count', text: 'Keep a frequency map and a running maximum; when the maximum can only grow while the window expands, the stale value is still safe to use.' },
    { name: 'Return value', text: 'Return the best length, the best window, or the count of valid windows; the count of valid windows adds the window size at each step instead of taking a maximum.' },
  ],
  patterns: [
    { name: 'Expand first, then repair', text: 'Each right step adds one element, and the left edge moves only until the window is valid again, so every index enters and leaves at most once.' },
    { name: 'Stale maximum is enough', text: 'The best count is never lowered while shrinking, because only a larger window can beat the answer; this keeps the check constant time.' },
    { name: 'Record after repair', text: 'The best length is recorded only after the window is valid, so every candidate answer is a window that satisfies the rule.' },
  ],
};
