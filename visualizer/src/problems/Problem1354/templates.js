// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template works backwards: repeatedly take the largest value, undo its last update, and repeat until the array is all ones.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'a max-heap keeps the largest value at the top while values are replaced' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'a heap gives the extreme value at each step without a full sort' },
  { number: 1753, title: 'Maximum Score From Removing Stones', relation: 'similar_to', pattern: 'a max-heap picks the largest pile at each step, and the rest decide when to stop' },
];

export const template = {
  category: 'Heap Simulation',
  pattern: 'Undo from the largest, with a modulo jump',
  templateName: 'reverse-max-heap-modulo',
  title: 'Undo a sum-replacement process',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different update', text: 'Change the update rule; the undo step must invert it, which changes the modulo line.' },
    { name: 'Count the steps', text: 'Count the undo steps instead of only checking reachability.' },
    { name: 'Return value', text: 'Return the sequence of operations in forward order, by reversing the undo log.' },
  ],
  patterns: [
    { name: 'Work backwards from the maximum', text: 'After a sum-replacement, the largest value is the only one that could have been the last update.' },
    { name: 'Modulo jumps many steps', text: 'Taking the remainder skips every subtraction that would keep the largest value above the others.' },
    { name: 'Base cases end the search', text: 'When all values are one, or a value is not positive, the answer is decided without more steps.' },
  ],
};
