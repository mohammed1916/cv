// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a flatten-and-keep-order pass: each number is split into its digits in place.

const SIMILAR = [
  { number: 341, title: 'Flatten Nested List Iterator', relation: 'similar_to', pattern: 'expand each item into its parts, keeping order' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `def separateDigits(nums):
    result = []
    for x in nums:
        result.extend(int(d) for d in str(x))   # digits stay in their original order
    return result
`;

export const template = {
  category: 'Arrays',
  pattern: 'Expand each element in order',
  templateName: 'expand-digits-in-order',
  title: 'Separate the digits in an array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Base', text: 'Change the number base by converting with a different radix before splitting.' },
    { name: 'Digit order', text: 'Reverse the digit list if the output must read from the least significant digit.' },
  ],
  patterns: [
    { name: 'Expand in place', text: 'Each element produces a group of values appended in order.' },
    { name: 'Order preserved', text: 'Append to the result as you go, so the original sequence stays intact.' },
  ],
};
