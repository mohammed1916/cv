// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template builds the full list of dates first, then left-joins the totals, so empty dates keep a zero.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'a join of a sales table to a product table, with totals per group' },
  { number: 1795, title: 'Rearrange Products Table', relation: 'similar_to', pattern: 'a table reshaped by unpivoting its columns, one row per store' },
];

export const template = {
  category: 'SQL Joins and Calendars',
  pattern: 'Build the calendar, left-join the totals',
  templateName: 'calendar-left-join-totals',
  title: 'Friday purchase totals',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Different weekday', text: 'Change the weekday in the calendar step; the join is the same.' },
    { name: 'Different month', text: 'Change the date range; the calendar always comes first.' },
    { name: 'Return value', text: 'Return the count of purchases per day alongside the total.' },
  ],
  patterns: [
    { name: 'Calendar first', text: 'Starting from every date keeps the days with no purchases in the result.' },
    { name: 'Default zero', text: 'A day with no matching rows gets zero, not a missing row.' },
    { name: 'Date order', text: 'Results are returned in calendar order, so the output is easy to check.' },
  ],
};
