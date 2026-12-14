// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a line filter: test each line against the accepted shapes and keep the matches in file order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 192, title: 'Word Frequency', relation: 'similar_to', pattern: 'read the file once and emit results in a required order' },
  { number: 194, title: 'Transpose File', relation: 'similar_to', pattern: 'a line-by-line pass that rebuilds the file in a new shape' },
  { number: 195, title: 'Tenth Line', relation: 'variation_of', pattern: 'select lines by number from the same stream of rows' },
];

export const template = {
  category: 'Text processing',
  pattern: 'Line filter with a pattern test',
  templateName: 'line-filter-pattern',
  title: 'Filter lines by a pattern',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More shapes', text: 'Add alternatives to the pattern; the loop and the output order stay the same.' },
    { name: 'Field-based', text: 'Split each line into fields first, then test the field that matters.' },
    { name: 'Count matches', text: 'Count the matching lines instead of printing them.' },
  ],
  patterns: [
    { name: 'Anchor the whole line', text: 'Anchor the start and end so a longer line with the shape inside it does not match.' },
    { name: 'One pass, in order', text: 'Each line is tested once, and matches print in file order without a second pass.' },
    { name: 'Escape the literal parts', text: 'Characters such as parentheses and dots are literal in the shape, so they must be escaped.' },
  ],
};
