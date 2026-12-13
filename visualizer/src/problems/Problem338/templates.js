// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the offset dynamic programming method: each answer is built from an answer for a smaller index, shifted by one bit.

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'variation_of', pattern: 'count the set bits of one number instead of every number up to n' },
  { number: 231, title: 'Power of Two', relation: 'similar_to', pattern: 'a power of two has exactly one set bit, which a lowest-bit check exposes' },
  { number: 190, title: 'Reverse Bits', relation: 'similar_to', pattern: 'work on the bits of each value directly, one position at a time' },
];

const CODE = `def count_bits(n):
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i >> 1] + (i & 1)
    return dp
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Reuse a smaller index by removing one bit',
  templateName: 'bit-shift-dp-table',
  title: 'Counting bits',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count target', text: 'Change what is counted per index (set bits, unset bits, trailing zeros); the table still fills left to right from a smaller index.' },
    { name: 'Recurrence step', text: 'Replace the shift by one with another reduction, such as removing the lowest set bit with i & (i - 1), and keep the same fill order.' },
    { name: 'Range of answers', text: 'When only one index is needed, compute its count directly instead of filling the whole table, and keep the table when every index is returned.' },
  ],
  patterns: [
    { name: 'Smaller index first', text: 'Each answer depends only on an index that is already filled, so a single left-to-right pass is enough.' },
    { name: 'Shift as reduction', text: 'Dropping the last bit with a right shift maps every index to a smaller one, which turns the bit count into a table lookup plus the dropped bit.' },
    { name: 'Table over recount', text: 'Storing every answer costs memory but avoids recounting the bits of each index from scratch.' },
  ],
};
