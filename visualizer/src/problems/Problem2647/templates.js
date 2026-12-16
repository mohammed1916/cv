// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

const SIMILAR = [
  { number: 994, title: 'Rotting Oranges', relation: 'general_pattern', pattern: 'spread across neighbours by a local rule' },
  { number: 289, title: 'Game of Life', relation: 'general_pattern', pattern: 'cells change by what their neighbours do' },
];

export const template = {
  category: "Bit Manipulation",
  pattern: "Enumerate seeds then sweep",
  templateName: "color-the-triangle-red",
  title: "Color the Triangle Red",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Bigger n', text: 'Larger triangles need the same seed pattern with more rows.' },
    { name: 'Other spread rule', text: 'A different rule for turning red changes the neighbours that count.' },
  ],
  patterns: [
    { name: 'Seed then sweep', text: 'Choose the seed cells and then sweep row by row.' },
    { name: 'Two red neighbours', text: 'A white cell turns red once two side-sharing neighbours are red.' },
  ],
};
