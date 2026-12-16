// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 241, title: "Different Ways to Add Parentheses", relation: 'similar_to', pattern: "try every grouping" },
  { number: 224, title: "Basic Calculator", relation: 'similar_to', pattern: "evaluate an expression" },
  { number: 282, title: "Expression Add Operators", relation: 'similar_to', pattern: "search operator placements" },
];

export const template = {
  category: "Enumeration",
  pattern: "Try every cut on each side",
  templateName: "minimize-result-by-adding-parentheses-to-expression",
  title: "Minimize Result by Adding Parentheses to Expression",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other operators", text: "Different operators change how the four parts combine." },
    { name: "Longer expressions", text: "More operators need a table over sub-expressions." },
  ],
  patterns: [
    { name: "Two cuts", text: "One cut in the left number and one in the right number." },
    { name: "Empty side is one", text: "A missing outer factor counts as one in the product." },
  ],
};
