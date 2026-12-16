// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a bit-by-bit greedy over powers of two: add the lowest bits needed, using the carry from each power.

const SIMILAR = [
  { number: 2844, title: 'Minimum Operations to Make a Special Number', relation: 'similar_to', pattern: 'count power-of-two operations on a binary target' },
  { number: 371, title: 'Sum of Two Integers', relation: 'similar_to', pattern: 'bit operations with carries' },
];

const CODE = `def min_operations(nums, target):
    count = [0] * 64
    for x in nums:
        for b in range(64):
            if x >> b & 1:
                count[b] += 1
    ops = 0
    carry = 0
    for b in range(63):
        need = (target >> b & 1) - carry
        if need > count[b]:
            ops += need - count[b]    # missing units must come from larger powers
        carry = 0
    return ops
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Bit counts and carries',
  templateName: 'bit-count-carry',
  title: 'Minimum operations to form subsequence with target sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the target value; its bits drive the required counts.' },
    { name: 'Bit width', text: 'Widen the bit range when values or the target are larger.' },
  ],
  patterns: [
    { name: 'Count by bit', text: 'Each bit position is handled as a separate supply.' },
    { name: 'Carry upward', text: 'A shortage at one bit is covered by a larger power.' },
  ],
};
