// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template joins two tables on a key, groups the rows by the key, and aggregates each group.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1076, title: 'Project Employees II', relation: 'variation_of', pattern: 'the same join and group, with the most common key chosen instead of an average' },
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'joins two tables on a key and reports a value from each match' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'groups rows by a key and filters the groups by a count' },
];

export const template = {
  category: 'SQL joins and grouping',
  pattern: 'Join and group in SQL',
  templateName: 'join-group-aggregate',
  title: 'Project employees I',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different aggregate', text: 'Replace the average with a sum, count or maximum over the same groups.' },
    { name: 'Filter groups', text: 'Add a HAVING condition on the group to keep only some groups.' },
    { name: 'Rounding', text: 'Change the number of decimals in the rounded average.' },
  ],
  patterns: [
    { name: 'Join before group', text: 'Each employee row is paired with its project before grouping by project.' },
    { name: 'One row per group', text: 'The aggregate turns each project group into one output row.' },
    { name: 'Round at the end', text: 'Rounding happens after the average, not inside the sum.' },
  ],
};
