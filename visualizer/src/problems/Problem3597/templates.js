import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Dynamic Programming approach",
  templateName: "partition-string",
  title: "Partition String",
  similarProblems: [
    { number: 763, title: 'Partition Labels', relation: 'similar_to', pattern: 'cut as soon as a condition holds' },
    { number: 2405, title: 'Optimal Partition of String', relation: 'similar_to', pattern: 'start a new piece on a repeat' },
  ],
  code: python,
  commonChanges: [
    { name: 'Distinct pieces', text: 'Keep a set of pieces already seen.' },
    { name: 'Repeat rule', text: 'Cut when the piece repeats another one.' },
    { name: 'Count only', text: 'Return only the number of pieces.' },
  ],
  patterns: [{ name: "Partition String", text: "Cut a string from left to right: keep growing the current piece until it differs from every piece already kept, then keep it and start the next piece. Return the kept pieces in order." }],
};
