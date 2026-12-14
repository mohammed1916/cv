// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a two-state dynamic programme over the positions: keep each pair, or swap it, and carry the cheaper cost forward.
import { python } from './algorithm';

const SIMILAR = [
  { number: 801, title: 'Minimum Swaps To Make Sequences Increasing', relation: 'variation_of', pattern: 'two states per position, keep or swap, with the cost of each carried to the next position' },
];

export const template = {
  category: 'Two-State DP',
  pattern: 'Keep or swap each pair, carry both costs',
  templateName: 'keep-or-swap-two-state',
  title: 'Swaps to fix two array ends',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different goal', text: 'Change the required property at each index; the two states stay the same.' },
    { name: 'More arrays', text: 'Use one state per subset of arrays, which grows fast; the two-state idea works only for two.' },
    { name: 'Return value', text: 'Return the swapped positions, by recording the chosen state at each index.' },
  ],
  patterns: [
    { name: 'Two states per index', text: 'Whether the pair at an index is kept or swapped is the only decision, so two costs are enough.' },
    { name: 'Impossible is infinity', text: 'A state that cannot be reached carries an infinite cost, so the minimum ignores it.' },
    { name: 'Last index is fixed', text: 'The last pair must satisfy the goal, so the answer is read from the final two states.' },
  ],
};
