// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a run-length scan: find a block of exactly k equal letters with different neighbours.

const SIMILAR = [
  { number: 443, title: 'String Compression', relation: 'similar_to', pattern: 'group runs of equal letters in one scan' },
  { number: 1446, title: 'Consecutive Characters', relation: 'similar_to', pattern: 'track the length of the current run' },
];

const CODE = `def special_substring(s, k):
    n = len(s)
    i = 0
    while i < n:
        j = i
        while j < n and s[j] == s[i]:
            j += 1
        left_ok = i == 0 or s[i - 1] != s[i]
        right_ok = j == n or s[j] != s[i]
        if j - i == k and left_ok and right_ok:
            return True
        i = j
    return False
`;

export const template = {
  category: 'String',
  pattern: 'Run-length scan',
  templateName: 'run-length-scan',
  title: 'Find a run of exactly k equal letters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Run length', text: 'Change the exact-length test to a minimum or maximum.' },
    { name: 'Neighbour rule', text: 'Change the boundary checks when neighbours may be equal.' },
    { name: 'Output', text: 'Return the start index or the substring when the output needs it.' },
  ],
  patterns: [
    { name: 'Group runs', text: 'Equal letters are scanned as one run, so each run is handled once.' },
    { name: 'Check edges', text: 'The run must be bounded by different letters on each side.' },
  ],
};
