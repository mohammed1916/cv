import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "trionic-array-i",
  title: "Trionic Array I",
  similarProblems: [
    { number: 941, title: 'Valid Mountain Array', relation: 'similar_to', pattern: 'strict up then down' },
    { number: 845, title: 'Longest Mountain in Array', relation: 'similar_to', pattern: 'find the peak' },
  ],
  code: python,
  commonChanges: [
    { name: 'Four parts', text: 'Add a second valley.' },
    { name: 'Non-strict', text: 'Allow equal values.' },
    { name: 'Longest', text: 'Find the longest piece instead.' },
  ],
  patterns: [{ name: "Trionic Array I", text: "Find the peak-then-valley boundaries by scanning runs, then check the three segments have the required strict directions." }],
};
