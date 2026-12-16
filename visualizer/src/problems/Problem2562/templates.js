// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 125, title: 'Valid Palindrome', relation: 'similar_to', pattern: 'two pointers moving in from both ends' },
  { number: 344, title: 'Reverse String', relation: 'similar_to', pattern: 'swap or pair the two ends and move inward' },
];

export const template = {
  category: 'Array',
  pattern: 'Two pointers from the ends',
  templateName: 'approach-two-pointers-from-the-ends',
  title: 'Find the Array Concatenation Value',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Join in reverse', text: 'Concatenating the larger value in front changes only how the pair is combined.' },
    { name: 'Other combine', text: 'Swap concatenation for a different operation and the pointer walk is unchanged.' },
  ],
  patterns: [
    { name: 'Pair the ends', text: 'Join the first and last values as text and add them.' },
    { name: 'Odd middle', text: 'When one value remains in the middle, add it alone.' },
  ],
};
