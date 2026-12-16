// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "General",
  pattern: "Count map",
  templateName: "find-the-most-common-response",
  title: "Find the Most Common Response",
  similarProblems: [
    { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'count and rank values' },
    { number: 692, title: 'Top K Frequent Words', relation: 'similar_to', pattern: 'break ties alphabetically' },
  ],
  code: python,
  commonChanges: [
    { name: 'Total count', text: 'If duplicates in a day should count, skip the per-day set.' },
    { name: 'Top k', text: 'Return the top k responses by sorting on count and then text.' },
    { name: 'Tie rule', text: 'Change the tie order to the smallest or the earliest day.' },
  ],
  patterns: [
    { name: "Count map", text: "Count each response and return the most common." },
  ],
};
