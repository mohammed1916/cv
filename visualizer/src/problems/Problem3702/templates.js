// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses the XOR of the whole array: keep everything when it is non-zero, otherwise drop one non-zero value.

const SIMILAR = [
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'XOR of all values decides the answer' },
  { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'prefix XOR values' },
];

const CODE = `def longest_nonzero_xor_subsequence(nums):
    total = 0
    for x in nums:
        total ^= x
    if total != 0:
        return len(nums)                 # keep everything
    # the full XOR is zero: removing one non-zero value makes it non-zero
    if any(x != 0 for x in nums):
        return len(nums) - 1
    return 0
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Whole-array XOR decides the length',
  templateName: 'xor-total-decides',
  title: 'Longest subsequence with non-zero bitwise XOR',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the combining operation when the target is AND or OR.' },
    { name: 'Zero values', text: 'Zero values never change the XOR, so they are handled by the same test.' },
  ],
  patterns: [
    { name: 'Total first', text: 'The XOR of the whole array is the only number that needs checking.' },
    { name: 'Drop one', text: 'Removing a single value flips the total when it is non-zero.' },
  ],
};
