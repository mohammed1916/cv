// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the case classifier: test the three sides for equal, two-equal or distinct lengths.

const SIMILAR = [
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'a single rule per row, returned as a label' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Labels', text: 'Change the returned labels to the names the statement uses.' },
    { name: 'Order of tests', text: 'Test the invalid triangle first so later rules never see it.' },
  ],
  patterns: [
    { name: 'Ordered cases', text: 'Put the most specific rule first, as a case expression is read in order.' },
    { name: 'Equal-side count', text: 'Equal sides separate equilateral, isosceles and scalene.' },
  ],
};
