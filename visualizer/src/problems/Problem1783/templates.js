// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Stack columns, then group.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Stack columns, then group',
  templateName: 'problem1783-main',
  title: 'Grand Slam Titles',
  similarProblems: [
    { number: 1179, title: 'Reformat Department Table', relation: 'general_pattern', pattern: 'change the shape of a table with aggregates' },
    { number: 1393, title: 'Capital Gain/Loss', relation: 'general_pattern', pattern: 'aggregate rows by a key' },
    { number: 1445, title: 'Apples & Oranges', relation: 'general_pattern', pattern: 'per-key totals from labelled rows' },
  ],
  code: python,
  commonChanges: [
    { name: 'Another event', text: 'Add one more column to the UNION ALL.' },
    { name: 'Zero wins', text: 'Players with no title are left out by the final filter.' },
    { name: 'Per year', text: 'Group by year to count titles per year.' },
  ],
  patterns: [
    { name: 'Union the columns', text: 'Each column becomes a row with the player id, so one group counts all of them.' },
    { name: 'Group by player', text: 'Count rows per player to get the titles.' },
    { name: 'Join for names', text: 'Join to the player table to show the name.' },
  ],
};
