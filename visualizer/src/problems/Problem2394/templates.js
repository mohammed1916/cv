// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template groups the log rows per employee, sums a converted quantity, and filters the groups against a requirement.
import { sql } from './algorithm';

const SIMILAR = [
  { number: 181, title: 'Employees Earning More Than Their Managers', relation: 'similar_to', pattern: 'a self-comparison over one table, with the filter deciding who stays' },
  { number: 1978, title: "Employees Whose Manager Left the Company", relation: 'similar_to', pattern: 'a lookup of a related row, then a filter on its status' },
];

export const template = {
  category: 'SQL Aggregation',
  pattern: 'Group sessions, sum, filter against a target',
  templateName: 'group-sum-filter-target',
  title: 'Employees below their required time',
  similarProblems: SIMILAR,
  code: sql,
  commonChanges: [
    { name: 'Different rounding', text: 'Change how each session is converted to a unit; the grouping and filter stay.' },
    { name: 'At least the target', text: 'Use an inclusive comparison instead of a strict one.' },
    { name: 'Return value', text: 'Return the shortfall per employee, not only the id.' },
  ],
  patterns: [
    { name: 'Left join keeps the empty', text: 'Starting from the employee list keeps people with no logs, whose total is zero.' },
    { name: 'Convert before summing', text: 'Each session is converted to whole units first, so the sum is in the requested unit.' },
    { name: 'Strict comparison', text: 'A total exactly equal to the requirement is not below it, so it is dropped.' },
  ],
};
