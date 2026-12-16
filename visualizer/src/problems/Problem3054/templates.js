// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { sql } from './algorithm';

export const template = {
  category: 'SQL Conditional Labels',
  pattern: 'Parent test and child test, then CASE',
  templateName: 'case-from-parent-links',
  title: 'Classify nodes as root, inner or leaf',
  similarProblems: [
    { number: 608, title: 'Tree Node', relation: 'variation_of', pattern: 'a CASE rule labels each row from its parent column' },
    { number: 3053, title: 'Classifying Triangles by Lengths', relation: 'similar_to', pattern: 'a CASE chooses one label per row' },
  ],
  code: sql,
  commonChanges: [
    { name: 'Order of tests', text: 'Reordering the CASE changes the label when a node matches more than one rule.' },
    { name: 'Single node tree', text: 'A lone node has no parent and no children; decide its label explicitly.' },
  ],
  patterns: [
    { name: 'Root test', text: 'No parent means Root.' },
    { name: 'Child test', text: 'If some row names this node as parent, it is Inner; otherwise it is Leaf.' },
  ],
};
