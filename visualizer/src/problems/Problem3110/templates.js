// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 1685, title: 'Sum of Absolute Differences in a Sorted Array', relation: 'similar_to', pattern: 'sum absolute differences' },
    { number: 1480, title: 'Running Sum of 1d Array', relation: 'similar_to', pattern: 'one pass over neighbouring elements' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Wrap around', text: 'Add the difference between last and first letter for a circular string.' },
    { name: 'Squared', text: 'Squaring each difference changes the scoring rule.' },
  ],
  patterns: [
    { name: 'Neighbour pairs', text: 'Compare each letter with the next.' },
    { name: 'Add the gaps', text: 'Sum the absolute differences of their codes.' },
  ],
};
