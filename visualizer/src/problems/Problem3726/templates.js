// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { meta } from './meta';
import { python } from './algorithm';


export const template = {
  category: 'Math',
  pattern: 'Keep nonzero digits',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1317, title: 'Convert Integer to the Sum of Two No-Zero Integers', relation: 'similar_to', pattern: 'work with the digits of a number that must avoid zero' },
    { number: 7, title: 'Reverse Integer', relation: 'similar_to', pattern: 'rebuild a number from its digits' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different digit', text: 'Filter another digit by changing the comparison in the digit loop.' },
    { name: 'String shortcut', text: 'Replace "0" with the empty string and parse the result.' },
  ],
  patterns: [
    { name: 'Digit loop', text: 'Use divmod to pull digits and rebuild the number with the nonzero ones.' },
    { name: 'Edge case', text: 'Digits are read in reverse by divmod, so keep their order when rebuilding.' },
  ],
};
