import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 980, title: 'Unique Paths III', relation: 'similar_to', pattern: 'cover every cell' },
    { number: 79, title: 'Word Search', relation: 'similar_to', pattern: 'backtracking on a grid' },
  ],
  code: python,
  commonChanges: [
    { name: 'Order', text: 'The numbered cells must appear in order, so backtrack from each marker to the next.' },
    { name: 'Free ends', text: 'Without a fixed start, try every cell.' },
    { name: 'Count', text: 'Count the paths instead of returning one.' },
  ],
  patterns: [
    { name: 'Backtrack', text: 'Move to unvisited neighbours and undo the move when stuck.' },
    { name: 'Check markers', text: 'Reject any move that reaches a numbered cell out of order.' },
  ],
};
