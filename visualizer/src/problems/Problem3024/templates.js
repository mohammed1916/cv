// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 611, title: 'Valid Triangle Number', relation: 'similar_to', pattern: 'sort the sides, then compare two shorter sides to the longest' },
    { number: 976, title: 'Largest Perimeter Triangle', relation: 'similar_to', pattern: 'sorted sides with the same inequality test' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Degenerate sides', text: 'If a flat triangle is allowed, use at least instead of strictly greater in the inequality.' },
    { name: 'Other output', text: 'Return the perimeter or area instead of a name once the inequality passes.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'After sorting, one comparison with the largest side settles validity.' },
    { name: 'Count equal sides', text: 'Three equal is equilateral, two equal is isosceles, none is scalene.' },
  ],
};
