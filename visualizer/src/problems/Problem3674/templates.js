// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks for an already equal array, then applies one operation that uses the running AND of the array.

const SIMILAR = [
  { number: 2419, title: 'Longest Subarray With Maximum Bitwise AND', relation: 'similar_to', pattern: 'bitwise AND over a range of values' },
  { number: 2275, title: 'Largest Combination With Bitwise AND Greater Than Zero', relation: 'similar_to', pattern: 'AND of chosen values, counted per bit' },
];

const CODE = `def min_operations_to_equalize(nums):
    if len(set(nums)) == 1:
        return 0                         # already equal
    running = nums[0]
    for x in nums[1:]:
        running &= x                     # AND of the whole array
    return 1 if running == nums[0] else 2
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Check equality, then one bitwise operation',
  templateName: 'and-equalize-check',
  title: 'Minimum operations to equalize array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the combining operation when the single step uses OR or XOR.' },
    { name: 'Cases', text: 'Add a case for each new count of operations the statement allows.' },
  ],
  patterns: [
    { name: 'Zero case first', text: 'An array that is already equal needs no operation at all.' },
    { name: 'Whole-array fold', text: 'One fold over the array gives the value a single operation can produce.' },
  ],
};
