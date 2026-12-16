// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Dependency graph with recompute.
import { python } from './algorithm';

const SIMILAR = [
  { number: 307, title: 'Range Sum Query - Mutable', relation: 'similar_to', pattern: 'keeps range sums correct after point updates' },
  { number: 1146, title: 'Snapshot Array', relation: 'similar_to', pattern: 'a design problem that keeps values consistent over updates' },
  { number: 355, title: 'Design Twitter', relation: 'similar_to', pattern: 'a design problem with linked data and queries' },
];

export const template = {
  category: 'Design',
  pattern: 'Dependency graph with recompute',
  templateName: 'sheet-dependency-recompute',
  title: 'Design Excel Sum Formula',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other formulas', text: 'Add average or maximum as another formula type.' },
    { name: 'Lazy recompute', text: 'Recompute a cell only when it is read.' },
  ],
  patterns: [
    { name: 'Link to sources', text: 'A formula stores where its inputs are, not their values.' },
    { name: 'Update dependents', text: 'After a change, refresh every cell that depends on it.' },
  ],
};
