// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Running total",
  templateName: "problem985-running-total",
  title: "Sum of Even Numbers After Queries",
  similarProblems: [
    { number: 303, title: "Range Sum Query - Immutable", relation: 'similar_to', pattern: "maintain a total" },
    { number: 307, title: "Range Sum Query - Mutable", relation: 'similar_to', pattern: "update then query" },
  ],
  code: python,
  commonChanges: [
    { name: "Condition", text: "Change the even test to another condition on the value." },
    { name: "Update", text: "Remove the old value from the total before adding the new value." },
  ],
  patterns: [
    { name: "Keep a running sum", text: "Update the sum only for the one changed entry." },
    { name: "Subtract then add", text: "Take the old value out first if it counted, then add the new one if it counts." },
  ],
};
