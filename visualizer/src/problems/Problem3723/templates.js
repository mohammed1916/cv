// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Greedy fill with extremes',
  templateName: 'approach-greedy-fill',
  title: 'Maximize Sum of Squares of Digits',
  similarProblems: [
    { number: 2864, title: 'Maximum Odd Binary Number', relation: 'similar_to', pattern: 'rearrange digits greedily to maximise a value' },
    { number: 1323, title: 'Maximum 69 Number', relation: 'similar_to', pattern: 'change one digit greedily' },
    { number: 670, title: 'Maximum Swap', relation: 'similar_to', pattern: 'move large digits toward the front' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Cap per digit', text: 'If digits are capped, replace 9 with the cap and keep the same fill.' },
    { name: 'Minimise instead', text: 'To minimise the sum of squares, spread the total as evenly as possible.' },
  ],
  patterns: [
    { name: 'Fill with the max digit', text: 'Take as many 9s as the sum allows, then one remainder digit, then zeros.' },
    { name: 'Edge case', text: 'If the sum exceeds 9 times the length, no answer exists.' },
  ],
};
