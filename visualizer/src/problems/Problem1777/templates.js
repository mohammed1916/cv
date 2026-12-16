// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Pivot rows to columns.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Pivot rows to columns',
  templateName: 'products-price-for-each-store',
  title: 'Product',
  similarProblems: [
    { number: 1179, title: 'Reformat Department Table', relation: 'similar_to', pattern: 'one conditional aggregate for each output column' },
    { number: 1393, title: 'Capital Gain/Loss', relation: 'general_pattern', pattern: 'conditional aggregation by a label' },
  ],
  code: python,
  commonChanges: [
    { name: 'More stores', text: 'Add one more conditional aggregate per store.' },
    { name: 'Zero not NULL', text: 'Use COALESCE if a missing price should show as zero.' },
    { name: 'Unpivot', text: 'Reverse the shape with UNION ALL to turn columns into rows.' },
  ],
  patterns: [
    { name: 'One row per product', text: 'Group by product id so every store has a column in the same row.' },
    { name: 'Conditional aggregate', text: 'MAX(CASE WHEN store = ... THEN price END) picks the price.' },
    { name: 'Missing stays NULL', text: 'No price in a store leaves the column as NULL.' },
  ],
};
