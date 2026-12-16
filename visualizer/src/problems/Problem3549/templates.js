// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a convolution: each pair of terms adds into the degree equal to the sum of their degrees.

const SIMILAR = [
  { number: 2018, title: 'Check if Word Can Be Placed Crossword', relation: 'similar_to', pattern: 'pair each cell with its neighbours by position' },
  { number: 43, title: 'Multiply Strings', relation: 'similar_to', pattern: 'multiply digit by digit and add into place values' },
];

const CODE = `def multiply_polynomials(a, b):
    # a[i] is the coefficient of x^i
    result = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            result[i + j] += x * y
    return result
`;

export const template = {
  category: 'Math',
  pattern: 'Convolution of coefficient lists',
  templateName: 'coefficient-convolution',
  title: 'Multiply two polynomials from their coefficients',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Modulus', text: 'Reduce each sum by a modulus when the coefficients are bounded.' },
    { name: 'Size', text: 'Use a fast transform when both polynomials are long.' },
    { name: 'Zero trim', text: 'Remove leading zero coefficients when the output must be trimmed.' },
  ],
  patterns: [
    { name: 'Degree adds', text: 'A product term of degree i plus j lands at position i plus j.' },
    { name: 'Accumulate', text: 'Each product adds into its position, so the result is a sum of contributions.' },
  ],
};
