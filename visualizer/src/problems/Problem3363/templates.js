// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Path enumeration',
  templateName: 'problem3363-main',
  title: 'Find the Maximum Number of Fruits Collected',
  similarProblems: [
    { number: 741, title: 'Cherry Pickup', relation: 'similar_to', pattern: 'several walkers collect from one grid without double counting' },
    { number: 1463, title: 'Cherry Pickup II', relation: 'similar_to', pattern: 'walkers move row by row in step' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different starts', text: 'If the three children start at other cells, only the move rules and the first-child path change.' },
    { name: 'Shared cell rule', text: 'If a shared cell paid per visitor, drop the visited set and add its value per child.' },
    { name: 'Row-by-row DP', text: 'Because every child moves one row or column per step, a DP over (step, positions) replaces the search.' },
  ],
  patterns: [
    { name: 'Path enumeration', text: 'Enumerate the paths of each child and combine them, keeping the largest total without double counting.' },
  ],
};
