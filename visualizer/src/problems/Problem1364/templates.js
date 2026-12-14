// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is aggregate then join in SQL: count contacts per customer, flag those whose contact email is a customer, and attach the totals to each invoice.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'a join that carries fields from another table' },
  { number: 511, title: 'Game Play Analysis I', relation: 'similar_to', pattern: 'a grouped table per player' },
  { number: 1321, title: 'Restaurant Growth', relation: 'similar_to', pattern: 'a grouped table over dates' },
];

export const template = {
  category: 'Database',
  pattern: 'Aggregate then join',
  templateName: 'sql-aggregate-join',
  title: 'Number of trusted contacts of a customer',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Subquery', text: 'Compute the counts in a subquery per customer, then join it to the invoices.' },
    { name: 'Left join', text: 'Use a left join so a customer with no contacts still appears with a zero.' },
    { name: 'Count distinct', text: 'Count distinct contacts when duplicate rows would inflate the count.' },
  ],
  patterns: [
    { name: 'Group first', text: 'Grouping the contacts gives one count per customer before any join.' },
    { name: 'Flag by lookup', text: 'A contact is trusted when its email appears in the customers table.' },
    { name: 'Join the totals', text: 'The per-customer result is attached to each invoice row.' },
  ],
};
