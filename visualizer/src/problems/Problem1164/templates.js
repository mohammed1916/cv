// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a latest-before-date lookup in SQL: for each product, take the newest price change on or before the date, with a default starting price.
import { python } from './algorithm';

const SIMILAR = [
  { number: 585, title: 'Investments in 2016', relation: 'similar_to', pattern: 'a subquery finds a value tied to a matching earlier row' },
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank rows inside each group with a window function' },
  { number: 1321, title: 'Restaurant Growth', relation: 'variation_of', pattern: 'running totals over a date window' },
];

export const template = {
  category: 'Database',
  pattern: 'Latest value on or before a date',
  templateName: 'sql-latest-before-date',
  title: 'Product price at a given date',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Window function', text: 'Rank each product's changes by date descending and keep the first row.' },
    { name: 'Correlated subquery', text: 'Select the maximum change date per product before the target, then join back for the price.' },
    { name: 'Default value', text: 'Use COALESCE or a left join to supply the default when no change exists yet.' },
  ],
  patterns: [
    { name: 'Newest qualifying row', text: 'Among rows on or before the date, the one with the latest date is the answer.' },
    { name: 'Join then pick', text: 'Matching a product to every change, then keeping the newest qualifying one, avoids a nested loop in the logic.' },
    { name: 'Default is a row', text: 'A product with no earlier change still needs one output row.' },
  ],
};
