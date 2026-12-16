// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the parity count with XOR: a value that appears exactly twice is counted once, and the rest cancel out.

const SIMILAR = [
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'XOR cancels values that appear an even number of times' },
];

const CODE = `from collections import Counter

def duplicate_xor(nums):
    counts = Counter(nums)
    result = 0
    for value, times in counts.items():
        if times == 2:
            result ^= value          # only values seen exactly twice contribute
    return result
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Exact count filter then XOR',
  templateName: 'exact-count-xor',
  title: 'Find the XOR of numbers which appear twice',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count rule', text: 'Change the count test when values must appear a different number of times.' },
    { name: 'Operator', text: 'Change the combine operator when the answer is a sum or an OR.' },
  ],
  patterns: [
    { name: 'Count then combine', text: 'Count first, then combine only the values that pass the test.' },
    { name: 'XOR identity', text: 'XOR of a value with itself is zero, which removes pairs.' },
  ],
};
