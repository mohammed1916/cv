// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template labels each row from two facts gathered by a single pass: whether it has a parent, and whether it is a parent.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 608, title: 'Tree Node', relation: 'variation_of', pattern: 'a CASE rule labels each row from its parent column and from whether it appears as a parent' },
];

export const template = {
  category: 'SQL Conditional Labels',
  pattern: 'Parent test and child test, then CASE',
  templateName: 'case-from-parent-links',
  title: 'Classify nodes as root, inner or leaf',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'More labels', text: 'Add a label for another condition inside the CASE; the two tests stay.' },
    { name: 'Different key', text: 'Use another column as the link; the labels follow the same two tests.' },
    { name: 'Return value', text: 'Return the depth of each node, which needs a recursive query.' },
  ],
  patterns: [
    { name: 'Two facts per row', text: 'Each row is labelled from whether it has a parent and whether any row names it as a parent.' },
    { name: 'Order of the tests', text: 'The root test comes first, so a root is never also labelled as a leaf.' },
    { name: 'A set of parents', text: 'The list of parent ids is built once, and each row is checked against it.' },
  ],
};
