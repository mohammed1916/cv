// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template scans pairs of positions and counts the flips each block needs, then keeps the cheapest choice per block.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1758, title: 'Minimum Changes To Make Alternating Binary String', relation: 'similar_to', pattern: 'two target patterns are compared position by position, and the cheaper one is kept' },
  { number: 1653, title: 'Minimum Deletions to Make String Balanced', relation: 'similar_to', pattern: 'a scan that chooses the cheapest split point for a binary string' },
];

export const template = {
  category: 'Binary Strings',
  pattern: 'Compare each block with the valid patterns',
  templateName: 'block-pattern-cost',
  title: 'Fewest flips for valid blocks',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Longer blocks', text: 'Use blocks of a different size; the cost of each block is counted the same way.' },
    { name: 'Different valid patterns', text: 'Change the allowed patterns; only the cost table changes.' },
    { name: 'Return value', text: 'Return the flipped string, by recording the choice made for each block.' },
  ],
  patterns: [
    { name: 'Each block is independent', text: 'A block of two positions is checked on its own, so the costs add up.' },
    { name: 'Cost is a mismatch count', text: 'Flips needed for a block equal the number of positions that differ from the valid form.' },
    { name: 'Constant extra space', text: 'Only the current block is inspected, so the memory use does not grow with the string.' },
  ],
};
