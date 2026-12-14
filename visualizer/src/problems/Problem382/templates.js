// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'LinkedList',
  pattern: 'Reservoir sampling',
  templateName: 'problem382-main',
  title: 'Linked List Random Node',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'At the i-th node, replace the kept value with probability 1/i. Each node survives the later replacements with the same total chance, so every node ends up equally likely.' },
  ],
  patterns: [
    { name: 'Reservoir sampling', text: 'At the i-th node, replace the kept value with probability 1/i. Each node survives the later replacements with the same total chance, so every node ends up equally likely.' },
  ],
};
