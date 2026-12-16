// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Digit dynamic programming",
  templateName: "number-of-beautiful-integers-in-the-range",
  title: "Number of Beautiful Integers in the Range",
  similarProblems: [
    { number: 2719, title: 'Count of Integers', relation: 'similar_to', pattern: 'digit DP for a range with a digit condition' },
    { number: 2376, title: 'Count Special Integers', relation: 'similar_to', pattern: 'count numbers under a bound digit by digit' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other digit balance', text: 'Track another quantity, such as digit sum, instead of the even-minus-odd difference.' },
    { name: 'Different divisor', text: 'Change k to change the size of the remainder part of the state.' },
  ],
  patterns: [
    { name: "Digit dynamic programming", text: "Track the even-minus-odd difference and the remainder modulo k while building digits under the bound." },
  ],
};
