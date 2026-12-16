// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Bellman-Ford style relaxation",
  templateName: "maximize-amount-after-two-days-of-conversions",
  title: "Maximize Amount After Two Days of Conversions",
  similarProblems: [
    { number: 399, title: 'Evaluate Division', relation: 'similar_to', pattern: 'multiply rates along a path' },
    { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'best value over a limited number of steps' },
  ],
  code: python,
  commonChanges: [
    { name: 'One day only', text: 'With one day, relax rates until no better amount is found.' },
    { name: 'Different second-day rates', text: 'Convert on day one, then use the second table for the next best path.' },
    { name: 'Money loops', text: 'If rates loop for profit, bound the number of relaxations.' },
  ],
  patterns: [
    { name: "Bellman-Ford style relaxation", text: "Relax every conversion rate for each day in turn to find the best amount in each currency." },
  ],
};
