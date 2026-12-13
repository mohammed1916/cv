// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the fixed-size sliding window with letter counts: keep counts for the current window and compare them with the target counts.

const SIMILAR = [
  { number: 438, title: 'Find All Anagrams in a String', relation: 'variation_of', pattern: 'the same fixed-size window and count comparison, but every matching start index is collected' },
  { number: 76, title: 'Minimum Window Substring', relation: 'similar_to', pattern: 'a count-based window that grows and shrinks to cover all required letters' },
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'two letter-count maps must be equal, the same comparison applied to whole strings' },
];

const CODE = `def check_inclusion(s1, s2):
    k = len(s1)
    if k > len(s2):
        return False
    need = [0] * 26
    have = [0] * 26
    for ch in s1:
        need[ord(ch) - ord('a')] += 1
    for i, ch in enumerate(s2):
        have[ord(ch) - ord('a')] += 1
        if i >= k:
            have[ord(s2[i - k]) - ord('a')] -= 1
        if i >= k - 1 and have == need:
            return True
    return False
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Fixed-size window with letter counts',
  templateName: 'fixed-window-count-compare',
  title: 'Permutation in string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window length', text: 'Keep the window length equal to the pattern length; when the length is fixed, each step adds one letter on the right and removes one on the left.' },
    { name: 'Result form', text: 'Return a boolean on the first match, or collect every start index where the counts match, without changing the window update.' },
    { name: 'Alphabet', text: 'Use a fixed array of 26 counts for lowercase letters, or a map when the alphabet is larger; the comparison stays the same.' },
  ],
  patterns: [
    { name: 'Slide, do not restart', text: 'Each move changes only two counts, the letter entering and the letter leaving, so the window is never recounted from scratch.' },
    { name: 'Fixed target counts', text: 'The counts of the pattern are built once and never change, so every window is compared against the same target.' },
    { name: 'Compare only when full', text: 'The comparison runs only after the window has reached its full length, so partial windows are never accepted.' },
  ],
};
