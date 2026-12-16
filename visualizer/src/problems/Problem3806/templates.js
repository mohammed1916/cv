// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template fixes bits from the highest to the lowest and checks each candidate with a greedy test.

const SIMILAR = [
  { number: 2275, title: 'Largest Combination With Bitwise AND Greater Than Zero', relation: 'similar_to', pattern: 'count set bits per position to build the best AND' },
  { number: 2419, title: 'Longest Subarray With Maximum Bitwise AND', relation: 'similar_to', pattern: 'reason about bits to find the best AND' },
];

const CODE = `def max_and_after_increments(nums, ops):
    best = 0
    for bit in range(31, -1, -1):     # try to set the highest bits first
        candidate = best | (1 << bit)
        cost = 0
        for x in nums:
            need = candidate & ~x
            if need:
                cost += (need & -need)   # cheapest increment to set the missing bit
        if cost <= ops:
            best = candidate
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Greedy bit by bit',
  templateName: 'greedy-bit-build',
  title: 'Maximum bitwise AND after increment operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost model', text: 'Change the cost of one bit to the increment rule the statement defines.' },
    { name: 'Bit width', text: 'Use the bit width of the largest allowed value.' },
  ],
  patterns: [
    { name: 'High bit first', text: 'A higher bit outweighs every lower bit, so decide bits from the top.' },
    { name: 'Feasibility per bit', text: 'Keep a bit only when the total cost still fits the budget.' },
  ],
};
