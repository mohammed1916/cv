// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Matrix',
  pattern: 'Valid 3 by 3 windows, then per-pixel average',
  templateName: 'valid-window-average',
  title: 'Find the Grid of Region Average',
  similarProblems: [
    { number: 661, title: 'Image Smoother', relation: 'similar_to', pattern: 'average over a 3 by 3 window' },
    { number: 1314, title: 'Matrix Block Sum', relation: 'similar_to', pattern: 'sliding block over a grid' },
  ],
  code: python,
  commonChanges: [
    { name: 'Window size', text: 'A larger window changes the neighbour test and the divisor.' },
    { name: 'Rounding', text: 'Rounding up instead of down only changes the final division.' },
  ],
  patterns: [
    { name: 'Test every window', text: 'A 3 by 3 window counts only if all adjacent pairs inside it pass the threshold.' },
    { name: 'Average of averages', text: 'Each pixel averages the window means that cover it, or keeps itself if none do.' },
  ],
};
