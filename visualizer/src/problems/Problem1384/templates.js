// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is date expansion in SQL: turn each period into its days, group the days by product and year, and sum the sales.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1321, title: 'Restaurant Growth', relation: 'similar_to', pattern: 'a calendar of days joined to sales' },
  { number: 511, title: 'Game Play Analysis I', relation: 'similar_to', pattern: 'a grouped minimum per player' },
  { number: 1068, title: 'Product Sales Analysis I', relation: 'similar_to', pattern: 'joins from sales to product names' },
];

export const template = {
  category: 'Database',
  pattern: 'Expand periods then group by year',
  templateName: 'sql-date-expansion',
  title: 'Total sales amount by year',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Daily amount', text: 'Divide the total of each period by its number of days to get a daily rate, then sum by year.' },
    { name: 'Leap years', text: 'Use the actual day count of each year rather than 365 for the split.' },
    { name: 'Recursive calendar', text: 'Generate the dates with a recursive CTE before joining.' },
  ],
  patterns: [
    { name: 'One row per day', text: 'Expanding each period to days lets a year boundary split cleanly.' },
    { name: 'Group by year and product', text: 'The sum is taken within each product and year pair.' },
    { name: 'Attach names last', text: 'The product name is joined after the grouping.' },
  ],
};
