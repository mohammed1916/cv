// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a recursive descent over the string with one shared cursor.
import { python } from './algorithm';

const SIMILAR = [
  { number: 105, title: 'Construct Binary Tree from Preorder and Inorder Traversal', relation: 'similar_to', pattern: 'a recursive build from a split point' },
  { number: 606, title: 'Construct String from Binary Tree', relation: 'similar_to', pattern: 'the same nesting structure in reverse' },
  { number: 449, title: 'Serialize and Deserialize BST', relation: 'similar_to', pattern: 'a recursive text format for a tree' },
];

export const template = {
  category: 'Tree',
  pattern: 'Recursive parse with a cursor',
  templateName: 'recursive-parse-tree',
  title: 'Construct binary tree from string',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other notation', text: 'Change the bracket rule; the cursor walk stays the same.' },
    { name: 'Build iteratively', text: 'Use a stack of open nodes instead of recursion.' },
    { name: 'Negative values', text: 'Read an optional sign before each number.' },
  ],
  patterns: [
    { name: 'Number then children', text: 'Each node is a number followed by an optional left group and an optional right group.' },
    { name: 'Cursor moves once', text: 'A shared index moves through the string, so the text is read once.' },
    { name: 'Stack depth', text: 'Recursion depth equals the nesting depth of the brackets.' },
  ],
};
