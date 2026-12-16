// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Digit swap with validity check.
import { python } from './algorithm';

const SIMILAR = [
  { number: 539, title: 'Minimum Time Difference', relation: 'similar_to', pattern: 'works with clock times and wraps past midnight' },
  { number: 401, title: 'Binary Watch', relation: 'similar_to', pattern: 'builds valid times from a limited set of options' },
  { number: 1736, title: 'Latest Time by Replacing Hidden Digits', relation: 'similar_to', pattern: 'fills time digits under validity rules' },
];

export const template = {
  category: 'Simulation',
  pattern: 'Digit swap with validity check',
  templateName: 'reuse-digits-next-time',
  title: 'Next Closest Time',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Previous time', text: 'Search backward for the closest earlier time.' },
    { name: 'Minute scan', text: 'Step minute by minute and test the allowed digits.' },
  ],
  patterns: [
    { name: 'Smallest larger digit', text: 'From the right, replace a digit with the next larger allowed digit.' },
    { name: 'Validity limits', text: 'Hours stay below 24 and minutes below 60.' },
  ],
};
