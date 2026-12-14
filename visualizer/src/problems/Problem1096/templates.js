// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a recursive parser: alternatives form unions and neighbours form products.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1087, title: 'Brace Expansion', relation: 'similar_to', pattern: 'expanding braces into a list of words' },
  { number: 394, title: 'Decode String', relation: 'similar_to', pattern: 'a stack that saves the outer state before a nested group' },
  { number: 726, title: 'Number of Atoms', relation: 'similar_to', pattern: 'a stack of counts for nested groups' },
];

export const template = {
  category: 'Stack',
  pattern: 'Recursive expansion of nested sets',
  templateName: 'nested-set-expand',
  title: 'Brace expansion II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Unions', text: 'Combine the expanded sets with a union operation.' },
    { name: 'Sorted output', text: 'Sort the final set to match the required order.' },
    { name: 'Nested depth limit', text: 'Add a limit on the depth of nesting.' },
  ],
  patterns: [
    { name: 'Comma is a union', text: 'A comma between alternatives unions the sets built on each side.' },
    { name: 'Juxtaposition is a product', text: 'Two adjacent parts combine into every pairing of their words.' },
    { name: 'Parse one group at a time', text: 'A group is parsed fully before its result joins the outer level.' },
  ],
};
