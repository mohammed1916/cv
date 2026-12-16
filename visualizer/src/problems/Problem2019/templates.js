// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compute the correct answer and the possible wrong answers.
import { python } from './algorithm';

const SIMILAR = [
  { number: 241, title: "Different Ways to Add Parentheses", relation: 'similar_to', pattern: "results over all splits" },
  { number: 224, title: "Basic Calculator", relation: 'similar_to', pattern: "expression evaluation" },
];

export const template = {
  category: "Interval DP",
  pattern: "Possible values per range",
  templateName: "interval-value-sets",
  title: "Score of student answers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More operators", text: "Add more operations." },
    { name: "Count ways", text: "Count rather than collect." },
  ],
  patterns: [
    { name: "Split at operators", text: "Try each operator." },
    { name: "Set per range", text: "Store possible values." },
  ],
};
