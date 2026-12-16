// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks each substring: every distinct letter in it must appear the same number of times.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'a longest substring that meets a letter rule' },
  { number: 424, title: 'Longest Repeating Character Replacement', relation: 'similar_to', pattern: 'a longest window judged by letter counts' },
];

const CODE = `from collections import Counter

def longest_balanced_substring(s):
    best = 0
    for i in range(len(s)):
        counts = Counter()
        for j in range(i, len(s)):
            counts[s[j]] += 1
            values = set(counts.values())
            if len(values) == 1:         # every distinct letter has the same count
                best = max(best, j - i + 1)
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Substring check with letter counts',
  templateName: 'equal-letter-count-check',
  title: 'Longest balanced substring I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Balance rule', text: 'Change the test on the counts when balance means a different relation.' },
    { name: 'Speed', text: 'Use a sliding window or a hash of count profiles for longer strings.' },
  ],
  patterns: [
    { name: 'Check all substrings', text: 'Each start and end is tested, which is simple and exact for small inputs.' },
    { name: 'Set of counts', text: 'The substring is balanced when its distinct counts collapse to one value.' },
  ],
};
