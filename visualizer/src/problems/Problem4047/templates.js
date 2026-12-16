// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the parity-of-changes check: the XOR of the array changes by one value per operation, so compare the XOR with zero.

const SIMILAR = [
  { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'XOR of values in a range' },
  { number: 2683, title: 'Neighboring Bitwise XOR', relation: 'similar_to', pattern: 'XOR relations between neighbours' },
];

const CODE = `def min_ops_xor_zero(nums):
    total = 0
    for x in nums:
        total ^= x
    return 0 if total == 0 else 1
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'XOR of all values',
  templateName: 'xor-total-check',
  title: 'Minimum operations to make XOR of all elements zero',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change what one operation may do to a value.' },
    { name: 'Target', text: 'Compare the XOR with a different target value.' },
    { name: 'Count', text: 'Count how many elements must change when one change is not enough.' },
  ],
  patterns: [
    { name: 'XOR total', text: 'The XOR of all values is the quantity to fix.' },
    { name: 'Zero test', text: 'A total of zero needs no change.' },
    { name: 'Constant time', text: 'A single pass gives the answer.' },
  ],
};
