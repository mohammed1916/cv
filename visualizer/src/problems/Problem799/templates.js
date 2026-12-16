// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: overflow row by row.
import { python } from './algorithm'

const SIMILAR = [
  { number: 118, title: "Pascal's Triangle", relation: 'similar_to', pattern: "same overflow row by row idea" },
  { number: 120, title: "Triangle", relation: 'similar_to', pattern: "same overflow row by row idea" },
];

export const template = {
  category: "Simulation",
  pattern: "Overflow row by row",
  templateName: "overflow-pyramid",
  title: "Champagne Tower",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Capacity", text: "Change the glass capacity." },
    { name: "Split", text: "Divide overflow equally." },
  ],
  patterns: [
    { name: "Row by row", text: "Only the previous row is needed." },
    { name: "Cap result", text: "Report at most one for the queried glass." },
  ],
};
