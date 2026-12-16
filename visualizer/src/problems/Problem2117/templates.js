// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Count 2s and 5s, keep two ends.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Count 2s and 5s, keep two ends',
  templateName: 'abbreviating-the-product-of-a-range',
  title: 'Abbreviating the Product of a Range',
  similarProblems: [
    { number: 172, title: 'Factorial Trailing Zeroes', relation: 'similar_to', pattern: 'trailing zeros come from pairs of factors 2 and 5' },
    { number: 43, title: 'Multiply Strings', relation: 'general_pattern', pattern: 'big products handled without storing them in full' },
    { number: 50, title: 'Pow(x, n)', relation: 'general_pattern', pattern: 'modular power for the low digits' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other base', text: 'Count the prime factors of the new base to find trailing zeros.' },
    { name: 'Digit count', text: 'Change how many leading and trailing digits are kept.' },
    { name: 'Large ranges', text: 'Use logarithms for the leading digits and modular products for the tail.' },
  ],
  patterns: [
    { name: 'Strip zeros', text: 'Count 2 and 5 factors; zeros equal the smaller count.' },
    { name: 'Leading digits by log', text: 'Add logs of the numbers and turn the fraction into leading digits.' },
    { name: 'Tail by modulus', text: 'Multiply modulo a large power of ten after removing the factors.' },
  ],
};
