// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `# Sketch in Python: each row is (a, b, c) and the label is decided by equal sides.
def classify(a, b, c):
    if a + b <= c or a + c <= b or b + c <= a:
        return "Not A Triangle"
    if a == b == c:
        return "Equilateral"
    if a == b or b == c or a == c:
        return "Isosceles"
    return "Scalene"
`;

export const template = {
  category: 'SQL',
  pattern: 'Case expression on row values',
  templateName: 'case-rule-label',
  title: 'Classifying triangles by lengths',
  similarProblems: [
    { number: 610, title: 'Triangle Judgement', relation: 'similar_to', pattern: 'test the triangle inequality on each row' },
    { number: 3024, title: 'Type of Triangle', relation: 'variation_of', pattern: 'same classification written on an array' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Strict or loose', text: 'Allow flat triangles by changing the inequality from greater-than to at-least.' },
    { name: 'More labels', text: 'Add a label such as right-angled with one more branch in the CASE.' },
  ],
  patterns: [
    { name: 'Inequality first', text: 'Check that two sides exceed the third before naming the shape.' },
    { name: 'CASE on equal sides', text: 'Count equal sides to choose equilateral, isosceles or scalene.' },
  ],
};
