import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Generator",
  pattern: "Generator approach",
  templateName: "date-range-generator",
  title: "Date Range Generator",
  similarProblems: [
    { number: 2649, title: 'Nested Array Generator', relation: 'similar_to', pattern: 'a generator that produces values lazily' },
    { number: 2803, title: 'Factorial Generator', relation: 'similar_to', pattern: 'a generator that advances state at every request' },
  ],
  code: python,
  commonChanges: [
    { name: 'Step size', text: 'Change the number of days added at each step to change the spacing of the dates.' },
    { name: 'Backward range', text: 'Allow a negative step by flipping the stop test to compare against the end from above.' },
  ],
  patterns: [
    { name: "Date Range Generator", text: "Yield one date, add the step, and stop once the next date would pass the end." },
    { name: 'Inclusive end', text: 'The end date is included, so the last yield may equal the end exactly.' },
  ],
};
