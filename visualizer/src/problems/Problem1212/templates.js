// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1280, title: 'Students and Examinations', relation: 'similar_to', pattern: 'both sides then sum' },
  { number: 1204, title: 'Last Person to Fit in the Bus', relation: 'similar_to', pattern: 'both sides then sum' },
];

export const template = {
  category: 'Database',
  pattern: 'Both sides then sum',
  templateName: 'sql-two-sided-points',
  title: 'Team Scores in Football Tournament',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Scoring', text: 'Change the point values.' },
    { name: 'Join', text: 'Left join teams to keep those with no matches.' },
  ],
  patterns: [
    { name: 'Stack both sides', text: 'Union home and away scoring rows.' },
    { name: 'Left join preserves zero', text: 'Teams without rows still appear.' },
  ],
};
