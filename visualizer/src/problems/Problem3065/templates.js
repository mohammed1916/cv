// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { meta } from './meta';
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Count values below the threshold',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 3066, title: 'Minimum Operations to Exceed Threshold Value II', relation: 'variation_of', pattern: 'same goal with a different operation' },
    { number: 2357, title: 'Make Array Zero by Subtracting Equal Amounts', relation: 'similar_to', pattern: 'count values by simple scan' },
  ],
  code: python,
  commonChanges: [
    { name: 'Heap version', text: 'When operations merge numbers, switch to a min-heap as in version II.' },
    { name: 'At most threshold', text: 'Using at-most-k instead of below-k shifts the comparison.' },
  ],
  patterns: [
    { name: 'Smallest goes first', text: 'Each operation removes the smallest value.' },
    { name: 'Count the small ones', text: 'The answer equals how many values are below k.' },
  ],
};
