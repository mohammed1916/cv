// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks that each value is within one slot of its home index, since only then can global and local inversions match.
import { python } from './algorithm';

const SIMILAR = [
  { number: 769, title: 'Max Chunks To Make Sorted', relation: 'similar_to', pattern: 'compares each value with its position to find where the prefix is complete' },
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'uses the index of each value as its home position' },
  { number: 41, title: 'First Missing Positive', relation: 'similar_to', pattern: 'places values at their home index as a check' },
];

export const template = {
  category: 'Arrays',
  pattern: 'Distance check to the home index',
  templateName: 'home-index-distance-check',
  title: 'Global and local inversions',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different bound', text: 'Change the allowed distance from one slot to another value and check the same way.' },
    { name: 'Count inversions', text: 'Count the inversions directly with a merge sort; the distance check is a shortcut that does not count them.' },
    { name: 'Not a permutation', text: 'Map the values to their ranks before the check when the input is not a permutation.' },
  ],
  patterns: [
    { name: 'Only neighbours can cross', text: 'A value that moves more than one slot creates a non-adjacent inversion that a local count does not see.' },
    { name: 'One pass', text: 'Each value is checked once against its index.' },
    { name: 'Constant space', text: 'The check uses only the current value and index.' },
  ],
};
