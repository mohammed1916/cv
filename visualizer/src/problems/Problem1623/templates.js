// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Three-way join with ordering rules.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Three-way join with ordering rules',
  templateName: 'problem1623-main',
  title: 'All Valid Triplets That Can Represent a Country',
  similarProblems: [
    { number: 1280, title: 'Students and Examinations', relation: 'general_pattern', pattern: 'cross join of two lists before a count' },
    { number: 1075, title: 'Project Employees I', relation: 'general_pattern', pattern: 'join two tables to answer a group question' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different filter', text: 'Change the rule that rejects some combinations in the WHERE clause.' },
    { name: 'Distinct triples', text: 'Add a name comparison so the same triple is not listed in several orders.' },
    { name: 'Four tables', text: 'Add one more join with the same style of condition.' },
  ],
  patterns: [
    { name: 'Cross product', text: 'Joining without a condition lists every combination.' },
    { name: 'Filter after joining', text: 'The WHERE clause removes combinations that break the rule.' },
    { name: 'Name the aliases', text: 'Three aliases for one table keep each role clear.' },
  ],
};
