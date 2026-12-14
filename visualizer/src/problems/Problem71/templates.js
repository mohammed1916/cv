// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a stack that tracks a sequence of names: push the ordinary items, pop on the step that undoes one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 150, title: 'Evaluate Reverse Polish Notation', relation: 'similar_to', pattern: 'a stack holds the pending items, and each token either pushes a value or pops to combine it' },
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a stack records open items, and a closing token pops the matching one' },
  { number: 388, title: 'Longest Absolute File Path', relation: 'variation_of', pattern: 'a stack of path lengths, popped as the depth of the next line shrinks' },
];

export const template = {
  category: 'Stack',
  pattern: 'Stack of directory names',
  templateName: 'stack-path-tokens',
  title: 'Simplify path',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Keep a marker', text: 'Treat a second kind of token (for example a double dot in a different context) as a pop or a push by changing the branch that tests each piece.' },
    { name: 'Output format', text: 'Join the stack with a different separator, or return the stack itself, without changing the scan.' },
    { name: 'Root handling', text: 'When popping an empty stack must do nothing, check the stack is not empty before the pop, as the template does.' },
  ],
  patterns: [
    { name: 'Push and pop by token', text: 'Each piece is handled once: ordinary names are pushed, and an undo token pops the last one.' },
    { name: 'Empty means root', text: 'An empty stack is the root, so an undo at the root has nothing to remove.' },
    { name: 'Single pass', text: 'Splitting and scanning once gives the result in linear time.' },
  ],
};
