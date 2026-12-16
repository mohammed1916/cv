// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Neighbour box average.
import { python } from './algorithm';

const SIMILAR = [
  { number: 733, title: 'Flood Fill', relation: 'similar_to', pattern: 'visits the neighbours of a cell in a grid' },
  { number: 48, title: 'Rotate Image', relation: 'similar_to', pattern: 'reads and writes grid cells by position' },
  { number: 54, title: 'Spiral Matrix', relation: 'similar_to', pattern: 'walks a grid with boundary checks' },
];

export const template = {
  category: 'Matrix',
  pattern: 'Neighbour box average',
  templateName: 'neighbour-box-average',
  title: 'Image Smoother',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Bigger box', text: 'Widen the loop offsets to use a larger neighbourhood.' },
    { name: 'In place', text: 'Pack old and new values in one number to avoid a copy.' },
  ],
  patterns: [
    { name: 'Read old, write new', text: 'Always read from the original image so changes do not spread.' },
    { name: 'Count real neighbours', text: 'Divide by the number of cells actually inside the grid.' },
  ],
};
