// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Single scan with early stop',
  templateName: 'approach-single-scan-with-early-stop',
  title: 'Check if Grid Satisfies Conditions',
  similarProblems: [
    { number: 766, title: 'Toeplitz Matrix', relation: 'similar_to', pattern: 'compare each cell with a neighbour' },
    { number: 2133, title: 'Check if Every Row and Column Contains All Numbers', relation: 'similar_to', pattern: 'check a rule row by row and column by column' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Different neighbour', text: 'Test the left neighbour instead of the right.' },
    { name: 'Count mistakes', text: 'Count failing cells instead of stopping at the first.' },
  ],
  patterns: [
    { name: 'Below must match', text: 'Every cell must equal the cell below it.' },
    { name: 'Right must differ', text: 'Every cell must differ from the cell to its right.' },
  ],
};
