// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { meta } from './meta';
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Block formula over powers of two',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 338, title: 'Counting Bits', relation: 'similar_to', pattern: 'count bits for a range of numbers' },
    { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count by blocks of digits' },
  ],
  code: python,
  commonChanges: [
    { name: 'Exponent sums', text: 'Sum exponents instead of multiplying, then use fast power.' },
    { name: 'Modulus', text: 'Use a different modulus for each query.' },
  ],
  patterns: [
    { name: 'Block formula', text: 'Count how many powers of two fall in each block.' },
    { name: 'Product by exponent', text: 'The product of powers equals two to the sum of their exponents.' },
  ],
};
