// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the XOR accumulator: pairs of equal values cancel to zero, so one pass leaves the lone value.

const SIMILAR = [
  { number: 137, title: 'Single Number II', relation: 'variation_of', pattern: 'every value repeats three times, so per-bit counts modulo 3 replace the XOR cancellation' },
  { number: 260, title: 'Single Number III', relation: 'variation_of', pattern: 'two values appear once, so XOR splits them by a differing bit before a second pass' },
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'XOR the values against their expected positions so matched pairs cancel and the odd one remains' },
];

const CODE = `def single_number(nums):
    result = 0
    for num in nums:
        result ^= num
    return result
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'XOR accumulator where equal pairs cancel',
  templateName: 'xor-pair-cancellation',
  title: 'Single number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Repeat count', text: 'When every value repeats k times rather than twice, XOR no longer cancels; count each bit position modulo k instead.' },
    { name: 'Two unique values', text: 'XOR all values to get the xor of the two lone numbers, then split them by any bit that is set in that xor and XOR each group.' },
    { name: 'Missing value', text: 'XOR the array together with the expected sequence of values; the matched pairs cancel and only the missing value is left.' },
  ],
  patterns: [
    { name: 'Cancel in pairs', text: 'a ^ a = 0 and a ^ 0 = a, so every duplicate removes itself and the accumulator ends on the unpaired value.' },
    { name: 'Order does not matter', text: 'XOR is commutative and associative, so the values can be combined in any order and the result is the same.' },
    { name: 'Constant extra space', text: 'A single integer holds the running answer, so the scan uses O(n) time and O(1) extra space without a hash set.' },
  ],
};
