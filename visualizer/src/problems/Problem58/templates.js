// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the end-anchored scan: skip the trailing separators, then measure the run of letters that follows.

const SIMILAR = [
  { number: 151, title: 'Reverse Words in a String', relation: 'similar_to', pattern: 'split on spaces and keep the words, ignoring repeated separators' },
  { number: 434, title: 'Number of Segments in a String', relation: 'variation_of', pattern: 'count word starts by looking at each position and its left neighbour' },
  { number: 14, title: 'Longest Common Prefix', relation: 'similar_to', pattern: 'compare characters position by position and stop at the first mismatch' },
];

const CODE = `class Solution:
    def lengthOfLastWord(self, s: str) -> int:
        i = len(s) - 1
        while i >= 0 and s[i] == ' ':
            i -= 1
        length = 0
        while i >= 0 and s[i] != ' ':
            length += 1
            i -= 1
        return length
`;

export const template = {
  category: 'String',
  pattern: 'Scan from the end, skip separators, count one run',
  templateName: 'end-anchored-scan',
  title: 'Length of last word',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'First word instead of last', text: 'Scan from the left, skip leading spaces, and stop at the first space after a word.' },
    { name: 'Longest word', text: 'Keep a running maximum of run lengths across the whole string instead of stopping after one run.' },
    { name: 'Separators other than spaces', text: 'Change the test that ends a run so that commas or tabs also separate words.' },
  ],
  patterns: [
    { name: 'Start where the answer is', text: 'The last word is at the end of the string, so the scan starts there and never looks at earlier words.' },
    { name: 'Two phases', text: 'First skip the part that is not wanted, then count the part that is. Each phase only moves forward.' },
  ],
};
