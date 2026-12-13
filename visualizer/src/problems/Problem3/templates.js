// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sliding window with a last-seen map: the right edge advances one step at a time,
// and the left edge jumps past a repeat only when that repeat is still inside the window.

const SIMILAR = [
  { number: 159, title: 'Longest Substring with At Most Two Distinct Characters', relation: 'variation_of', pattern: 'the same window, but the window is shrunk by a count of distinct characters instead of a repeat' },
  { number: 424, title: 'Longest Repeating Character Replacement', relation: 'similar_to', pattern: 'a sliding window that grows while its non-majority characters fit a budget, shrinking otherwise' },
  { number: 76, title: 'Minimum Window Substring', relation: 'similar_to', pattern: 'expand the right edge, then move the left edge while the window stays valid, tracking counts per character' },
];

const CODE = `def length_of_longest_substring(s):
    char_map = {}
    left = 0
    max_len = 0
    for right, ch in enumerate(s):
        if ch in char_map and char_map[ch] >= left:
            left = char_map[ch] + 1
        char_map[ch] = right
        max_len = max(max_len, right - left + 1)
    return max_len
`;

export const template = {
  category: 'Sliding window',
  pattern: 'Window with last-seen positions',
  templateName: 'sliding-window-last-seen',
  title: 'Longest substring without repeating characters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Validity rule', text: 'Change the collision test to match the rule: a repeat, a distinct-count limit, or a budget of replacements.' },
    { name: 'Record what is stored', text: 'Store the last index for exact repeats, or a count for rules that count occurrences inside the window.' },
    { name: 'Objective', text: 'Track the longest valid window for a maximum, or the shortest valid window when the left edge is moved while the window remains valid.' },
  ],
  patterns: [
    { name: 'Left edge only moves forward', text: 'A repeat that lies before the left edge no longer matters, so the left edge never has to move back.' },
    { name: 'One pass', text: 'Each character is read once by the right edge and the left edge moves at most once across the string, so the scan is linear.' },
    { name: 'Window length after each step', text: 'Measure the window after the left edge is settled, so the length always describes a valid window.' },
  ],
};
