// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Reduce each power modulo 10 first, then raise it modulo m, and keep the indexes that hit the target.

const SIMILAR = [
  { number: 372, title: 'Super Pow', relation: 'similar_to', pattern: 'modular powers with a big exponent' },
  { number: 50, title: 'Pow(x, n)', relation: 'similar_to', pattern: 'fast exponentiation' },
  { number: 2550, title: 'Count Collisions of Monkeys on a Polygon', relation: 'similar_to', pattern: 'modular power then a correction' },
];

const CODE = `result = []
for i, (a, b, c, m) in enumerate(variables):
    if pow(pow(a, b, 10), c, m) == target:
        result.append(i)
return result
`;

export const template = {
  category: 'Math',
  pattern: 'Reduce the exponent modulo ten, then power modulo m',
  templateName: 'double-modular-power',
  title: 'Double Modular Exponentiation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the target value to match a different question.' },
    { name: 'Modulus', text: 'The inner exponent uses modulus 10.' },
    { name: 'Empty result', text: 'No matches returns an empty list.' },
  ],
  patterns: [
    { name: 'Two modular steps', text: 'The inner power is reduced first, then the outer.' },
    { name: 'Index output', text: 'Report the indexes that match.' },
    { name: 'Fast power', text: 'Built-in modular power keeps the cost low.' },
  ],
};
