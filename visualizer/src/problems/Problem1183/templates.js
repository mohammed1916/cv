// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1292, title: 'Maximum Side Length of a Square with Sum Less than or Equal to Threshold', relation: 'similar_to', pattern: 'residue class frequency' },
  { number: 566, title: 'Reshape the Matrix', relation: 'similar_to', pattern: 'residue class frequency' },
  { number: 1074, title: 'Number of Submatrices That Sum to Target', relation: 'similar_to', pattern: 'residue class frequency' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Residue class frequency',
  templateName: 'residue-class-frequency',
  title: 'Maximum Number of Ones',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Window', text: 'Change the window shape to a rectangle.' },
    { name: 'Selection', text: 'Select the top counts using a sort.' },
  ],
  patterns: [
    { name: 'Residue classes', text: 'Cells with equal row and column remainders behave alike.' },
    { name: 'Sort by count', text: 'Larger classes are chosen first.' },
  ],
};
