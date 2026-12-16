import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Choose visible people with binomials",
  templateName: "count-state-dp",
  title: "Direction assignments with exactly K visible people",
  similarProblems: [
    { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "count choices with binomial coefficients" },
    { number: 118, title: "Pascal's Triangle", relation: "similar_to", pattern: "build binomial coefficients with addition" },
    { number: 2400, title: "Number of Ways to Reach a Position After Exactly k Steps", relation: "similar_to", pattern: "count paths with a combinatorial formula" },
  ],
  code: python,
  commonChanges: [
    { name: "Different position", text: "The choice counts depend only on how many people are left and right of the chosen position." },
    { name: "Modulus", text: "Apply the modulus after each sum when counts grow." },
    { name: "Up to k visible", text: "Sum the totals for each value up to k." },
  ],
  patterns: [
    { name: "Split left and right", text: "Visible people on the left choose a of the left side and k - a of the right side." },
    { name: "Pascal table", text: "Small binomials come from the Pascal table, so no division is needed." },
  ],
};
