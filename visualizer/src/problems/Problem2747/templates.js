// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sort and sliding window",
  templateName: "count-zero-request-servers",
  title: "Count Zero Request Servers",
  similarProblems: [
    { number: 1851, title: 'Minimum Interval to Include Each Query', relation: 'similar_to', pattern: 'sort queries and events together, then sweep with a window' },
    { number: 2251, title: 'Number of Flowers in Full Bloom', relation: 'similar_to', pattern: 'answer sorted queries offline against time-ordered events' },
  ],
  code: python,
  commonChanges: [
    { name: 'Window edges', text: 'Make the window exclusive at either end by changing the comparison used when requests enter or leave.' },
    { name: 'Report which servers', text: 'Return the idle server ids instead of the count by keeping a set of active ids.' },
  ],
  patterns: [
    { name: "Sort and sliding window", text: "Sort requests and queries, then count distinct servers within each window." },
  ],
};
