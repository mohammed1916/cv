// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: 'Group average, then filter above it',
  templateName: "employees-project-allocation",
  title: "Employees Project Allocation",
  similarProblems: [
    { number: 184, title: 'Department Highest Salary', relation: 'similar_to', pattern: 'group statistic then compare each row with it' },
    { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank rows inside each group' },
  ],
  code: python,
  commonChanges: [
    { name: 'Strict or equal', text: 'Include or exclude people exactly at the team average by changing the comparison.' },
    { name: 'Median instead', text: 'Compare with the team median in place of the mean.' },
  ],
  patterns: [
    { name: 'Average per team', text: 'Aggregate workload for each team first.' },
    { name: 'Join back', text: 'Join assignments to their team average and keep those above it.' },
  ],
};
