// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { meta } from './meta';
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Try each lowest count',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1647, title: 'Minimum Deletions to Make Character Frequencies Unique', relation: 'similar_to', pattern: 'adjust letter counts to satisfy a rule' },
    { number: 2423, title: 'Remove Letter To Equalize Frequency', relation: 'similar_to', pattern: 'compare letter counts after removals' },
  ],
  code: python,
  commonChanges: [
    { name: 'Strict equal', text: 'If k is zero, the rule becomes all counts equal.' },
    { name: 'Choose the base', text: 'Trying each count as the lowest allowed value covers every plan.' },
  ],
  patterns: [
    { name: 'Count letters', text: 'Work on the counts, not on the string.' },
    { name: 'Try each low value', text: 'Delete letters below the base and trim those above base plus k.' },
  ],
};
