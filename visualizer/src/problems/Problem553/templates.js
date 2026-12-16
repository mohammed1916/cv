// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math and greedy",
  pattern: "Group the tail to be the denominator",
  templateName: "group-the-tail-to-be-the-denominator",
  title: "Optimal Division",
  similarProblems: [
    { number: 150, title: "Evaluate Reverse Polish Notation", relation: 'similar_to', pattern: "group the tail to be the denominator" },
    { number: 241, title: "Different Ways to Add Parentheses", relation: 'similar_to', pattern: "group the tail to be the denominator" },
    { number: 282, title: "Expression Add Operators", relation: 'similar_to', pattern: "group the tail to be the denominator" },
  ],
  code: python,
  commonChanges: [
    { name: "Operation", text: "Other operators need a table of bests." },
    { name: "Maximize or minimize", text: "To minimize, swap the roles." },
  ],
  patterns: [
    { name: "Grouped denominator", text: "Dividing by a grouped tail divides by the product of the later numbers." },
    { name: "Edge sizes", text: "Handle one and two numbers separately." },
  ],
};
