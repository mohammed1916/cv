// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template turns each wide row into one row per store, keeping only the values that are present.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1132, title: 'Reported Posts II', relation: 'similar_to', pattern: 'groups rows and aggregates the result per key' },
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'joins rows to report one value per match' },
  { number: 1075, title: 'Project Employees I', relation: 'similar_to', pattern: 'groups rows per key' },
];

export const template = {
  category: 'SQL reshaping',
  pattern: 'Unpivot with conditional rows',
  templateName: 'unpivot-skip-null',
  title: 'Rearrange products table',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More stores', text: 'Add another column to the list of stores.' },
    { name: 'Keep missing', text: 'Keep the rows with missing values instead of skipping them.' },
    { name: 'Pivot back', text: 'Reverse the reshape by grouping the rows back into columns.' },
  ],
  patterns: [
    { name: 'One row per pair', text: 'Each product and store pair becomes its own row.' },
    { name: 'Skip what is absent', text: 'A missing store value produces no row.' },
    { name: 'Union of columns', text: 'The reshape is a union of one query per store.' },
  ],
};
