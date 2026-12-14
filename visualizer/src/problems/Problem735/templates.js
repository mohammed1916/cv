// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a stack of survivors: a new item fights the top of the stack while the two move towards each other.
import { python } from './algorithm';

const SIMILAR = [
  { number: 150, title: 'Evaluate Reverse Polish Notation', relation: 'similar_to', pattern: 'a stack of pending values, combined as each token arrives' },
  { number: 946, title: 'Validate Stack Sequences', relation: 'similar_to', pattern: 'pops the stack when the next item matches its top' },
  { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'removes the top when a new item cancels it, as a collision cancels the smaller one' },
];

export const template = {
  category: 'Stack',
  pattern: 'Stack of right-movers, resolve against the top',
  templateName: 'stack-collision-resolve-top',
  title: 'Asteroid collision',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Keep both on equal', text: 'When sizes are equal both are removed; the template already does this in one branch.' },
    { name: 'Survivor count', text: 'Count the survivors instead of listing them; the stack update is the same.' },
    { name: 'Different collision rule', text: 'Change the rule that picks the winner; the stack discipline stays the same.' },
  ],
  patterns: [
    { name: 'Only opposite directions collide', text: 'Two asteroids moving the same way never meet, so only a right-mover on the stack can meet a left-mover.' },
    { name: 'Resolve against the top', text: 'The nearest right-mover is the one that meets the new asteroid first.' },
    { name: 'Each item pushed and popped once', text: 'Each asteroid changes the stack at most a bounded number of times.' },
  ],
};
