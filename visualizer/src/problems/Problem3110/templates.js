// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the adjacent difference sum: add the absolute gap between each pair of neighbours.

const SIMILAR = [
  { number: 1480, title: 'Running Sum of 1d Array', relation: 'similar_to', pattern: 'one pass that uses each value and its neighbour' },
];

const CODE = `def score_of_string(s):
    total = 0
    for i in range(1, len(s)):
        total += abs(ord(s[i]) - ord(s[i - 1]))   # gap between neighbouring characters
    return total
`;

export const template = {
  category: 'Strings',
  pattern: 'Adjacent pair sum',
  templateName: 'adjacent-difference-sum',
  title: 'Score of a string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance', text: 'Change the gap formula when the score uses a different distance.' },
    { name: 'Cyclic', text: 'Include the wrap-around pair when the string is circular.' },
  ],
  patterns: [
    { name: 'Neighbour pairs', text: 'Each pair is visited once in a single pass.' },
    { name: 'Absolute gap', text: 'Use the absolute difference so order of the pair does not matter.' },
  ],
};
