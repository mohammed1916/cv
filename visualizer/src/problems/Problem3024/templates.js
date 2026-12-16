// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the side check: sort the three lengths, then compare the sums and the equal pairs.

const SIMILAR = [
  { number: 611, title: 'Valid Triangle Number', relation: 'similar_to', pattern: 'sort the sides, then compare the sum of the two smaller ones' },
];

const CODE = `def triangle_type(nums):
    a, b, c = sorted(nums)
    if a + b <= c:
        return "none"                   # the sides do not close a triangle
    if a == b == c:
        return "equilateral"
    if a == b or b == c:
        return "isosceles"
    return "scalene"
`;

export const template = {
  category: 'Geometry',
  pattern: 'Sort, then compare side sums',
  templateName: 'sorted-sides-classify',
  title: 'Type of triangle',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Labels', text: 'Change the returned labels to the ones the statement uses.' },
    { name: 'Degenerate case', text: 'Change the closing test when a zero-area triangle counts.' },
  ],
  patterns: [
    { name: 'Sorted sides', text: 'After sorting, only the two smallest sides need the sum test.' },
    { name: 'Equal count', text: 'Count equal pairs to tell equilateral, isosceles and scalene apart.' },
  ],
};
