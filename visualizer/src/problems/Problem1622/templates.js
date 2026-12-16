// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Lazy affine transform.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Lazy affine transform',
  templateName: 'approach-lazy-affine-transform',
  title: 'Fancy Sequence',
  similarProblems: [
    { number: 50, title: 'Pow(x, n)', relation: 'general_pattern', pattern: 'fast modular power for the inverse' },
    { number: 307, title: 'Range Sum Query - Mutable', relation: 'general_pattern', pattern: 'an update that applies to many positions' },
    { number: 1146, title: 'Snapshot Array', relation: 'general_pattern', pattern: 'lazy storage that defers work until read' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Other modulus', text: 'Choose a prime modulus so the inverse exists.' },
    { name: 'Range updates', text: 'Use a segment tree with lazy tags when changes apply only to a range.' },
    { name: 'Rollback', text: 'Store a stack of transforms to undo the last operations.' },
  ],
  patterns: [
    { name: 'Global multiplier and offset', text: 'Keep one pair (a, b) so every stored value reads as a * value + b.' },
    { name: 'Store the inverse on append', text: 'Save (x - b) / a so reading later reapplies the current transform.' },
    { name: 'Modular inverse', text: 'Divide with a modular inverse, using the fast power.' },
  ],
};
