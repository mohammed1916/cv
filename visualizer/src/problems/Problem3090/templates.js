// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sliding window with counts: grow the right end and shrink the left until no character appears more than twice.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'sliding window with character counts' },
];

const CODE = `def max_length_two_occurrences(s):
    counts = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        while counts[ch] > 2:              # shrink until this letter appears at most twice
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Window with a count limit',
  templateName: 'window-count-limit',
  title: 'Maximum length substring with two occurrences',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Limit', text: 'Change the count limit in the shrink test.' },
    { name: 'Scope', text: 'Track several limits when more than one character has a rule.' },
  ],
  patterns: [
    { name: 'Shrink on violation', text: 'The left end moves only when the rule breaks.' },
    { name: 'Best length', text: 'Record the best window after each right step.' },
  ],
};
