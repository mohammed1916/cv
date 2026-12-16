// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Collect coefficients and constants.
import { python } from './algorithm';

const SIMILAR = [
  { number: 224, title: 'Basic Calculator', relation: 'similar_to', pattern: 'reads signs and numbers in order' },
  { number: 227, title: 'Basic Calculator II', relation: 'similar_to', pattern: 'parses a string into numeric terms' },
  { number: 592, title: 'Fraction Addition and Subtraction', relation: 'similar_to', pattern: 'parses signed terms and combines them' },
];

export const template = {
  category: 'Math',
  pattern: 'Collect coefficients and constants',
  templateName: 'collect-linear-terms',
  title: 'Solve the Equation',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More unknowns', text: 'Keep a coefficient for each unknown name.' },
    { name: 'Fractions', text: 'Keep exact fractions instead of integers.' },
  ],
  patterns: [
    { name: 'Move to one side', text: 'Subtract the right side so the equation reads a times x equals b.' },
    { name: 'Three outcomes', text: 'One value, no solution, or infinite solutions.' },
  ],
};
