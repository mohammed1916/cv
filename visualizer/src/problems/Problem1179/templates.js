// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1795, title: 'Rearrange Products Table', relation: 'similar_to', pattern: 'pivot with conditional aggregation' },
  { number: 1378, title: 'Replace Employee ID With The Unique Identifier', relation: 'similar_to', pattern: 'pivot with conditional aggregation' },
  { number: 1393, title: 'Capital Gain/Loss', relation: 'similar_to', pattern: 'pivot with conditional aggregation' },
];

export const template = {
  category: 'Database',
  pattern: 'Pivot with conditional aggregation',
  templateName: 'sql-pivot',
  title: 'Reformat Department Table',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Columns', text: 'Add a column for each category.' },
    { name: 'Aggregate', text: 'Use SUM, MAX or COUNT per pivot cell.' },
  ],
  patterns: [
    { name: 'CASE inside aggregate', text: 'Pick a value only for the matching month.' },
    { name: 'Group by key', text: 'One output row per department.' },
  ],
};
