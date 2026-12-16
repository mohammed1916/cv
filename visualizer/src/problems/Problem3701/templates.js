// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template adds values at even indices and subtracts values at odd indices in one pass.

const SIMILAR = [
  { number: 1295, title: 'Find Numbers with Even Number of Digits', relation: 'similar_to', pattern: 'a single pass with a parity test' },
  { number: 1480, title: 'Running Sum of 1d Array', relation: 'similar_to', pattern: 'one running total over the array' },
];

const CODE = `def alternating_sum(nums):
    total = 0
    for i, x in enumerate(nums):
        total += x if i % 2 == 0 else -x   # even positions add, odd positions subtract
    return total
`;

export const template = {
  category: 'Arrays',
  pattern: 'Signed running total',
  templateName: 'parity-signed-sum',
  title: 'Compute alternating sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sign start', text: 'Start with a minus sign when the first position subtracts.' },
    { name: 'Pattern', text: 'Use a period other than two when the signs repeat differently.' },
  ],
  patterns: [
    { name: 'Parity decides sign', text: 'The index parity fixes each value sign without any extra array.' },
    { name: 'One pass', text: 'The running total is the whole state.' },
  ],
};
