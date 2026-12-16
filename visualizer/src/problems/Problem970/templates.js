// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Enumerate powers",
  templateName: "problem970-enumerate-powers",
  title: "Powerful Integers",
  similarProblems: [
    { number: 231, title: "Power of Two", relation: 'similar_to', pattern: "power testing" },
    { number: 326, title: "Power of Three", relation: 'similar_to', pattern: "repeated division by a base" },
  ],
  code: python,
  commonChanges: [
    { name: "Base one", text: "When a base is 1 the power list has one entry, so stop that loop." },
    { name: "Bound", text: "The loop stops when the power exceeds the bound." },
  ],
  patterns: [
    { name: "Two power lists", text: "Build all powers of x and of y up to the bound." },
    { name: "Distinct sums", text: "Add every pair and keep distinct sums in a set." },
  ],
};
