// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Group and maximum time",
  templateName: "bikes-last-time-used",
  title: "Bikes Last Time Used",
  similarProblems: [
    { number: 511, title: 'Game Play Analysis I', relation: 'similar_to', pattern: 'group by one key and take the earliest value' },
    { number: 586, title: 'Customer Placing the Largest Number of Orders', relation: 'similar_to', pattern: 'group by a key and order the groups by an aggregate' },
  ],
  code: python,
  commonChanges: [
    { name: 'Earliest instead of latest', text: 'Use the minimum start time per bike to find when it was first used.' },
    { name: 'Tie order', text: 'Break equal last times by bike number, ascending or descending as the output requires.' },
  ],
  patterns: [
    { name: "Group and maximum time", text: "Group the rides by bike, take the latest end time, and sort the bikes by it." },
    { name: "One row per bike", text: "A bike with many rides still produces a single output row, using only its latest end time." },
  ],
};
