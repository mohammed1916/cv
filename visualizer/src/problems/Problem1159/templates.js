// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'window function rank' },
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'window function rank' },
  { number: 178, title: 'Rank Scores', relation: 'similar_to', pattern: 'window function rank' },
];

export const template = {
  category: 'Database',
  pattern: 'Window function rank',
  templateName: 'sql-rank-second',
  title: 'Market Analysis II',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Rank position', text: 'Change which rank number is selected.' },
    { name: 'Join target', text: 'Compare against another attribute of the joined row.' },
  ],
  patterns: [
    { name: 'ROW_NUMBER per partition', text: 'Number rows within each seller by date.' },
    { name: 'Left join fallback', text: 'Use a left join so sellers with no second sale still appear.' },
  ],
};
