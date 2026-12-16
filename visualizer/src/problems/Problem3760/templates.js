// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans the string and tracks which starting characters have been used.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'track the last seen position of each character' },
  { number: 2405, title: 'Optimal Partition of String', relation: 'similar_to', pattern: 'cut a new piece whenever a character repeats in the current piece' },
];

const CODE = `def max_substrings_distinct_start(s):
    used = set()                      # starting characters already taken
    count = 0
    seen_in_piece = set()
    for ch in s:
        seen_in_piece.add(ch)
        if ch not in used:
            used.add(ch)
            count += 1
            seen_in_piece = set()
    return count
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Distinct starts with a seen set',
  templateName: 'distinct-start-greedy',
  title: 'Maximum substrings with distinct start',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Start rule', text: 'Change the key used for a start, such as the first character or a pair.' },
    { name: 'Reset rule', text: 'Clear the piece set only when a new piece is closed.' },
  ],
  patterns: [
    { name: 'Greedy cut', text: 'Closing a piece as soon as its start is new keeps the count maximal.' },
    { name: 'Set of starts', text: 'A set answers whether a start was already used in constant time.' },
  ],
};
