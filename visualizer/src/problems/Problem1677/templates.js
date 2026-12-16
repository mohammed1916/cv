// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Left join with sum.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Left join with sum',
  templateName: 'products-worth-over-invoices',
  title: 'Product',
  similarProblems: [
    { number: 1587, title: 'Bank Account Summary II', relation: 'similar_to', pattern: 'group a joined table and sum per key' },
    { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'general_pattern', pattern: 'left join and keep rows without partners' },
    { number: 1407, title: 'Top Travellers', relation: 'general_pattern', pattern: 'left join, sum per key, then order' },
  ],
  code: python,
  commonChanges: [
    { name: 'Zero invoices', text: 'Use COALESCE so a product with no invoices shows zero.' },
    { name: 'Other measure', text: 'Sum a different column, such as the number of units.' },
    { name: 'Inner join', text: 'Use an inner join if products without invoices must be dropped.' },
  ],
  patterns: [
    { name: 'Keep every product', text: 'A left join from products keeps products without invoices.' },
    { name: 'Group per product', text: 'Group on the product to get one total per row.' },
    { name: 'Order the result', text: 'Sort by product id for a stable result.' },
  ],
};
