// Template for the guided pipeline’s Similar, Template, Changes and Patterns stages.
// The template is a group filter in SQL: group each product’s sales, keep the groups whose dates all fall inside the window.
import { python } from './algorithm';

const SIMILAR = [
  { number: 511, title: 'Game Play Analysis I', relation: 'similar_to', pattern: 'a grouped minimum date per player' },
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'join sales to products and report per-sale fields' },
  { number: 1321, title: 'Restaurant Growth', relation: 'variation_of', pattern: 'a moving window of days summed over a date range' },
];

export const template = {
  category: 'Database',
  pattern: 'Group filter by date range',
  templateName: 'sql-group-filter',
  title: 'Sales analysis III',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Any day outside', text: 'Use a HAVING check that counts sales outside the window; the product qualifies when that count is zero.' },
    { name: 'Half-open ranges', text: 'Compare the date with a start and an end boundary to avoid counting the end day twice.' },
    { name: 'Exact match', text: 'Filter to the window first, then compare each product’s count with its total.' },
  ],
  patterns: [
    { name: 'Every row must pass', text: 'A group qualifies only when no row falls outside the range.' },
    { name: 'Filter in the group', text: 'Grouping the sales by product lets one HAVING test decide each product.' },
    { name: 'Count outside rows', text: 'Counting the failing rows is often simpler than checking every row inside.' },
  ],
};
