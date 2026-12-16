// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Recursive expansion then anti-join.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Recursive expansion then anti-join',
  templateName: 'find-the-subtasks-that-did-not-execute',
  title: 'Find the Subtasks That Did Not Execute',
  similarProblems: [
    { number: 1613, title: 'Find the Missing IDs', relation: 'similar_to', pattern: 'generate a sequence with a recursive query, then find gaps' },
    { number: 1280, title: 'Students and Examinations', relation: 'general_pattern', pattern: 'build all combinations, then compare with real rows' },
  ],
  code: python,
  commonChanges: [
    { name: 'Larger counts', text: 'The recursion must reach the largest count in the data.' },
    { name: 'Using a numbers table', text: 'Replace the recursion with a prebuilt numbers table.' },
    { name: 'Keep executed', text: 'Invert the final test to list the subtasks that did run.' },
  ],
  patterns: [
    { name: 'Expand each task', text: 'The recursive query lists subtasks 1 to n for each task.' },
    { name: 'Anti-join', text: 'Keep expanded pairs with no match in the executed table.' },
    { name: 'Stop condition', text: 'The recursion stops when the subtask number reaches the count.' },
  ],
};
