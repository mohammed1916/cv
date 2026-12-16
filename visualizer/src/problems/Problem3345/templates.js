import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1281, title: 'Subtract the Product and Sum of Digits of an Integer', relation: 'similar_to', pattern: 'peel digits with mod 10 and multiply them' },
    { number: 202, title: 'Happy Number', relation: 'similar_to', pattern: 'loop over the digits of a number and repeat the step' },
  ],
  code: python,
  commonChanges: [
    { name: 'Larger bound', text: 'When n is huge, counting upward is too slow; build the smallest valid number digit by digit instead.' },
    { name: 'Different test', text: 'Swap the product test for a sum or a count of digits; the upward scan and digit loop stay the same.' },
    { name: 'Zero digit', text: 'A zero digit makes the product 0, which every target divides, so the next number with a zero ends the search.' },
  ],
  patterns: [
    { name: 'Upward scan', text: 'Test n, n+1, n+2 and so on; the first number that passes is the smallest.' },
    { name: 'Digit product', text: 'Multiply digits with mod 10 and integer division; stop early once the product is 0.' },
  ],
};
