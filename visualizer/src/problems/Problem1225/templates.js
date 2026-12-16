// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'gaps and islands' },
  { number: 1285, title: 'Find the Start and End Number of Continuous Ranges', relation: 'similar_to', pattern: 'gaps and islands' },
  { number: 601, title: 'Human Traffic of Stadium', relation: 'similar_to', pattern: 'gaps and islands' },
];

export const template = {
  category: 'Database',
  pattern: 'Gaps and islands',
  templateName: 'sql-gaps-islands',
  title: 'Report Contiguous Dates',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Group key', text: 'Subtract a row number from the date to build island ids.' },
    { name: 'Filter', text: 'Limit to a year.' },
  ],
  patterns: [
    { name: 'Date minus row number', text: 'Equal results mean one run.' },
    { name: 'Min and max per island', text: 'Report each period start and end.' },
  ],
};
