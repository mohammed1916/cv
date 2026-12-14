// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a stack of values waiting for a larger value; the arrival of a larger value answers all smaller waiting values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 503, title: 'Next Greater Element II', relation: 'variation_of', pattern: 'the same stack walk on a circular array' },
  { number: 556, title: 'Next Greater Element III', relation: 'similar_to', pattern: 'the next larger arrangement of the digits' },
  { number: 739, title: 'Daily Temperatures', relation: 'similar_to', pattern: 'a stack that answers when a larger value arrives' },
];

export const template = {
  category: 'Stack',
  pattern: 'Next greater value with a stack',
  templateName: 'next-greater-stack',
  title: 'Next greater element I',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Map from value', text: 'Store the answer for each value in a dictionary keyed by value.' },
    { name: 'Circular array', text: 'Walk the array twice so each value can find a greater value that wraps around.' },
    { name: 'Smaller next value', text: 'Change the comparison to find the next smaller element.' },
  ],
  patterns: [
    { name: 'Pop when larger arrives', text: 'When a larger value arrives, every smaller value waiting on the stack has found its answer.' },
    { name: 'Unanswered stay on stack', text: 'Values with no greater value later stay on the stack and get no answer.' },
    { name: 'One pass', text: 'Each value is pushed and popped once.' },
  ],
};
