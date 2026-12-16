// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: polynomial arithmetic.
import { python } from './algorithm'

const SIMILAR = [
  { number: 224, title: "Basic Calculator", relation: 'similar_to', pattern: "same polynomial arithmetic idea" },
  { number: 772, title: "Basic Calculator III", relation: 'similar_to', pattern: "same polynomial arithmetic idea" },
];

export const template = {
  category: "Parsing",
  pattern: "Polynomial arithmetic",
  templateName: "polynomial-eval",
  title: "Basic Calculator IV",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Evaluation map", text: "Replace variables with numbers first." },
    { name: "Term form", text: "Store terms as sorted variable tuples with coefficients." },
  ],
  patterns: [
    { name: "Stack parser", text: "Handle brackets and operator precedence." },
    { name: "Multiply terms", text: "Combine coefficients and merge variable lists." },
  ],
};
