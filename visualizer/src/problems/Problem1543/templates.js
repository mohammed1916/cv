// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Trim, lowercase, then group.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Trim, lowercase, then group',
  templateName: 'problem1543-main',
  title: 'Fix Product Name Format',
  similarProblems: [
    { number: 1667, title: 'Fix Names in a Table', relation: 'similar_to', pattern: 'normalise text in a column with string functions' },
    { number: 1484, title: 'Group Sold Products By The Date', relation: 'general_pattern', pattern: 'group rows by a derived key and aggregate' },
    { number: 1693, title: 'Daily Leads and Partners', relation: 'general_pattern', pattern: 'group by date and count distinct values' },
  ],
  code: python,
  commonChanges: [
    { name: 'Month format', text: 'Group by the year and month portion of the date, so the format must be fixed first.' },
    { name: 'Other cleaning', text: 'Add or remove cleaning steps, such as collapsing inner spaces.' },
    { name: 'Distinct count', text: 'Count distinct orders in place of every row if repeats are possible.' },
  ],
  patterns: [
    { name: 'Normalise before grouping', text: 'Two spellings of one product only merge if they are cleaned before GROUP BY.' },
    { name: 'Group by two keys', text: 'The pair of cleaned name and month defines one output row.' },
    { name: 'Order for output', text: 'Sort by the cleaned name and then the month to make the output stable.' },
  ],
};
