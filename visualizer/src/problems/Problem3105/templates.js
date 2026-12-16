// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { meta } from './meta';
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Increasing and decreasing run lengths',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 674, title: 'Longest Continuous Increasing Subsequence', relation: 'similar_to', pattern: 'track a run of increasing values' },
    { number: 978, title: 'Longest Turbulent Subarray', relation: 'similar_to', pattern: 'run lengths that reset on a rule break' },
  ],
  code: python,
  commonChanges: [
    { name: 'Non-strict', text: 'Allow equal neighbours by loosening the comparison.' },
    { name: 'Count runs', text: 'Count the runs instead of finding the longest.' },
  ],
  patterns: [
    { name: 'Two lengths', text: 'Track the current increasing and decreasing run at once.' },
    { name: 'Equal values', text: 'An equal neighbour resets both runs to one.' },
  ],
};
