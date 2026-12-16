// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a count-then-scan: count each digit, then check adjacent pairs against their counts.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a count or lookup table answers a check for each position' },
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'count first, then scan in order for the first match' },
];

const CODE = `from collections import Counter

def first_valid_pair(s):
    counts = Counter(s)
    for i in range(len(s) - 1):
        a, b = s[i], s[i + 1]
        if a != b and counts[a] == int(a) and counts[b] == int(b):
            return s[i:i + 2]
    return ""
`;

export const template = {
  category: 'String',
  pattern: 'Count, then scan pairs',
  templateName: 'count-then-scan-pairs',
  title: 'First adjacent pair that matches the digit counts',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair length', text: 'Change the window size to check a longer run of characters.' },
    { name: 'Count rule', text: 'Change the count test when the required count is different.' },
    { name: 'Return value', text: 'Return the index or the pair when the output format is different.' },
  ],
  patterns: [
    { name: 'Count first', text: 'Build the count table before the scan so each check is constant time.' },
    { name: 'First match', text: 'The scan stops at the first position that passes.' },
  ],
};
