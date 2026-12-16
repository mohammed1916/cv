// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1582, title: 'Special Positions in a Binary Matrix', relation: 'similar_to', pattern: 'row and column counts decide each cell' },
  { number: 1380, title: 'Lucky Numbers in a Matrix', relation: 'similar_to', pattern: 'row summaries combined with column summaries' },
];

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Row and column tallies',
  templateName: 'approach-row-and-column-tallies',
  title: 'Difference Between Ones and Zeros in Row and Column',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Different totals', text: 'If the cell score used only rows, or a difference of column counts, the column tallies could be dropped.' },
    { name: 'Non-binary grid', text: 'With values other than 0 and 1, count equal-to-target cells instead of ones.' },
  ],
  patterns: [
    { name: 'Two tally passes', text: 'Count ones per row and per column once, then each cell reads four numbers.' },
    { name: 'Zeros from sizes', text: 'Zeros are the line length minus ones, so no second count is needed.' },
  ],
};
