// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Simulate with visited set',
  templateName: 'approach-simulate-with-visited-set',
  title: 'Calculate Score After Performing Instructions',
  similarProblems: [
    { number: 457, title: 'Circular Array Loop', relation: 'similar_to', pattern: 'follow jumps until a repeat' },
    { number: 141, title: 'Linked List Cycle', relation: 'similar_to', pattern: 'detect a revisited position' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Cycle check', text: 'To return whether a loop exists, return as soon as an index repeats.' },
    { name: 'Jump rule', text: 'Change how the next index is computed; the visited set stays.' },
    { name: 'Early stop', text: 'If the jump leaves the array, stop and return the score.' },
  ],
  patterns: [],
};
