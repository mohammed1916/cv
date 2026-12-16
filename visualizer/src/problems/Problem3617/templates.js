import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "find-students-with-study-spiral-pattern",
  title: "Find Students with Study Spiral Pattern",
  similarProblems: [
    { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'rows in a run' },
    { number: 601, title: 'Human Traffic of Stadium', relation: 'similar_to', pattern: 'runs of three or more' },
  ],
  code: python,
  commonChanges: [
    { name: 'Longer cycle', text: 'Extend the cycle length.' },
    { name: 'Order', text: 'Order sessions by date.' },
    { name: 'Ties', text: 'Break ties by student id.' },
  ],
  patterns: [{ name: "Find Students with Study Spiral Pattern", text: "Look for a repeating three-subject cycle in each student’s sessions and report the longest spiral." }],
};
