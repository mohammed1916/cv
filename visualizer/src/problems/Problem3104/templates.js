// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the window with letter counts: a self-contained window has each letter occurring as a closed block.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'sliding window with counts that must satisfy a rule' },
];

const CODE = `def longest_self_contained(s):
    best = 0
    n = len(s)
    for left in range(n):
        counts = {}
        for right in range(left, n):
            counts[s[right]] = counts.get(s[right], 0) + 1
            # self-contained: the chosen letters appear only inside the window
            size = right - left + 1
            if size < n and all(
                s.count(ch) == counts[ch] for ch in counts
            ) and size > best:
                best = size
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Window whose letters are closed',
  templateName: 'closed-letter-window',
  title: 'Find longest self-contained substring',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Closure rule', text: 'Change the closure test to the statement condition.' },
    { name: 'Speed', text: 'Use prefix counts per letter to avoid recounting in the inner loop.' },
  ],
  patterns: [
    { name: 'Closed window', text: 'A window is valid when no chosen letter appears outside it.' },
    { name: 'Count to check', text: 'Compare window counts with total counts per letter.' },
  ],
};
