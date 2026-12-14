import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Bit Manipulation",
  pattern: "Bit Manipulation approach",
  templateName: "elevator-requests-iv",
  title: "Elevator Requests IV",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Elevator Requests IV", text: "Track the earliest finish time for every subset of requests and every last request served, extending one request at a time." }],
};
