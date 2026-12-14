// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a walk that records every visited point in a set and stops when a point repeats.
import { python } from './algorithm';

const SIMILAR = [
  { number: 874, title: 'Walking Robot Simulation', relation: 'similar_to', pattern: 'a walk on a grid with a set of obstacles' },
  { number: 202, title: 'Happy Number', relation: 'similar_to', pattern: 'a repeated state detected with a set' },
  { number: 141, title: 'Linked List Cycle', relation: 'similar_to', pattern: 'a visited check on repeated states' },
];

export const template = {
  category: 'Hash set',
  pattern: 'Set of visited positions',
  templateName: 'visited-position-set',
  title: 'Path crossing',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Hash of positions', text: 'Encode each position as one value for a faster set.' },
    { name: 'Count distinct', text: 'Count the positions instead of a yes or no.' },
    { name: 'Other moves', text: 'Change the move map; the visited check is the same.' },
  ],
  patterns: [
    { name: 'Store every position', text: 'Each visited point goes into a set.' },
    { name: 'Repeat means crossing', text: 'Landing on a seen point means the path crosses itself.' },
    { name: 'Start is visited', text: 'The start point is in the set before the first move.' },
  ],
};
