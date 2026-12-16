// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Group and filter.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Group and filter',
  templateName: 'approach-group-and-filter',
  title: 'The Number of Rich Customers',
  similarProblems: [
    { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'general_pattern', pattern: 'count distinct values with a filter' },
    { number: 595, title: 'Big Countries', relation: 'general_pattern', pattern: 'filter rows by a threshold' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Other threshold', text: 'Change the cutoff in the filter.' },
    { name: 'Total instead', text: 'Sum the amounts per customer and filter on that.' },
    { name: 'At least two', text: 'Group by customer and use HAVING for repeated bills.' },
  ],
  patterns: [
    { name: 'Filter then count', text: 'Keep bills above the cutoff and count distinct customers.' },
    { name: 'Distinct matters', text: 'A customer with several large bills counts once.' },
    { name: 'No grouping needed', text: 'A single distinct count answers the question.' },
  ],
};
