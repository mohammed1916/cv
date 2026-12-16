import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-absolute-difference-between-elements-with-constraint",
  title: "Minimum Absolute Difference Between Elements With Constraint",
  similarProblems: [
    { number: 220, title: 'Contains Duplicate III', relation: 'similar_to', pattern: 'sorted set of recent values, check the nearest neighbours' },
    { number: 729, title: 'My Calendar I', relation: 'similar_to', pattern: 'find the neighbours of a new item in a sorted structure' },
  ],
  code: python,
  commonChanges: [
    { name: 'Distance rule', text: 'Change the index gap x to an upper limit instead of a lower one, which turns the delayed set into a sliding window.' },
    { name: 'Faster inserts', text: 'Use a balanced ordered set instead of inserting into a list, to avoid slow shifting on large inputs.' },
  ],
  patterns: [{ name: "Minimum Absolute Difference Between Elements With Constraint", text: "Sweep right, keep the values at least x positions behind in a sorted set, and check the nearest neighbours of each value in that set." }],
};
