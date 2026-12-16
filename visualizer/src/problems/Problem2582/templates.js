// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1823, title: 'Find the Winner of the Circular Game', relation: 'similar_to', pattern: 'positions moving around a circle' },
  { number: 1535, title: 'Find the Winner of an Array Game', relation: 'general_pattern', pattern: 'simulate turns by a fixed rule' },
];

export const template = {
  category: 'Math',
  pattern: 'Simulate each second',
  templateName: 'approach-simulate-each-second',
  title: 'Pass the Pillow',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Closed form', text: 'Use time modulo twice the line length minus two to skip the step by step walk.' },
    { name: 'Longer pass', text: 'A larger time just wraps the pillow more times around.' },
  ],
  patterns: [
    { name: 'Bounce at ends', text: 'Reverse direction at the first and last person.' },
    { name: 'One step per second', text: 'Move one person each second until the time runs out.' },
  ],
};
