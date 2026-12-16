// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the adjacent-pair scan: compare each neighbouring pair and check the required difference.

const SIMILAR = [
  { number: 2016, title: 'Maximum Difference Between Increasing Elements', relation: 'similar_to', pattern: 'compare each value with the earlier values' },
  { number: 1748, title: 'Sum of Unique Elements', relation: 'similar_to', pattern: 'scan once and test a condition on neighbours' },
];

const CODE = `def check_adjacent_digit_differences(text):
    digits = [int(c) for c in text if c.isdigit()]
    result = []
    for i in range(len(digits) - 1):
        result.append(abs(digits[i] - digits[i + 1]))
    return result
`;

export const template = {
  category: 'Strings',
  pattern: 'Adjacent pair check',
  templateName: 'adjacent-pair-scan',
  title: 'Check adjacent digit differences',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair test', text: 'Change the comparison that each adjacent pair must pass.' },
    { name: 'Separators', text: 'Filter out non-digit characters before pairing.' },
    { name: 'Output', text: 'Return a flag or the list of differences as the task asks.' },
  ],
  patterns: [
    { name: 'Neighbour window', text: 'A window of two positions covers every adjacent pair.' },
    { name: 'Single pass', text: 'One loop is enough and keeps the work linear.' },
    { name: 'Digit extraction', text: 'Convert characters to integers before comparing.' },
  ],
};
