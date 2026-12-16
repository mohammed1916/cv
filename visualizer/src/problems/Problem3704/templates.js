// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Digit DP with a carry',
  templateName: 'problem3704-main',
  title: 'Count No-Zero Pairs That Sum to N',
  similarProblems: [
    { number: 2719, title: 'Count of Integers', relation: 'similar_to', pattern: 'count numbers digit by digit with a flag' },
    { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count by digit position' },
    { number: 357, title: 'Count Numbers with Unique Digits', relation: 'similar_to', pattern: 'count numbers with a digit rule' },
  ],
  code: python,
  commonChanges: [
    { name: 'Allowed digits', text: 'Change the forbidden digit by editing the digits allowed for each addend.' },
    { name: 'Three addends', text: 'Add one more addend to the state and widen the carry range.' },
  ],
  patterns: [
    { name: 'State', text: 'Position, carry and which addends have ended.' },
    { name: 'Edge case', text: 'Leading digits end an addend, so a zero is allowed only after its number has finished.' },
  ],
};
