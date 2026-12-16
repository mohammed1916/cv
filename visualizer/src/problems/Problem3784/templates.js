// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Keep the most costly letter',
  templateName: 'approach-keep-the-most-costly-letter',
  title: 'Minimum Deletion Cost to Make All Characters Equal',
  similarProblems: [
    { number: 1578, title: 'Minimum Time to Make Rope Colorful', relation: 'similar_to', pattern: 'delete items and keep the one with the highest cost' },
    { number: 1647, title: 'Minimum Deletions to Make Character Frequencies Unique', relation: 'similar_to', pattern: 'count deletions per letter' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Keep two letters', text: 'If two letters may remain, keep the two with the largest totals.' },
    { name: 'Cost per letter', text: 'Sum the cost of each letter once, then subtract the best from the total.' },
  ],
  patterns: [
    { name: 'Sum per letter', text: 'Total deletion cost per letter, then delete all but the costliest.' },
    { name: 'Edge case', text: 'A string with one distinct letter costs zero.' },
  ],
};
