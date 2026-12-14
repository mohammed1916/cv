// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template totals a score per key from two sides of a match, then ranks inside each group and keeps the top row.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank inside each group, then keep the rows at the top of the ranking' },
  { number: 570, title: 'Managers with at Least 5 Direct Reports', relation: 'similar_to', pattern: 'count rows per key and keep the keys over a threshold' },
];

export const template = {
  category: 'SQL Aggregation',
  pattern: 'Stack both sides, sum, rank, keep the top',
  templateName: 'sum-rank-top-per-group',
  title: 'Pick the leader of each group',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Different points rule', text: 'Change the points awarded per result; the stacking and sum stay the same.' },
    { name: 'Top k per group', text: 'Keep rank up to k instead of rank one.' },
    { name: 'Return value', text: 'Return the top score as well as the winner id.' },
  ],
  patterns: [
    { name: 'Stack both sides', text: 'A row with two roles needs both sides unioned before aggregation, or one side is missed.' },
    { name: 'Start from the full set', text: 'Starting from the players table keeps players with no matches, with a zero total.' },
    { name: 'Deterministic tie break', text: 'The ranking order includes the id, so the answer does not depend on row order.' },
  ],
};
