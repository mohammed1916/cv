// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Divide and conquer construction",
  templateName: "problem932-divide-and-conquer-construction",
  title: "Beautiful Array",
  similarProblems: [
    { number: 667, title: "Beautiful Arrangement II", relation: 'similar_to', pattern: "build an order with a required pattern" },
    { number: 526, title: "Beautiful Arrangement", relation: 'similar_to', pattern: "arrangements under a placement rule" },
  ],
  code: python,
  commonChanges: [
    { name: "Size", text: "The recurrence works for any n; only the stopping case at one element is needed." },
    { name: "Memo", text: "Cache each smaller array so repeated sizes are built once." },
  ],
  patterns: [
    { name: "Odds and evens", text: "Double each value of a smaller answer for the odd and even halves, so no mean sits between two others." },
    { name: "Parity separation", text: "A mean of two values of different parity cannot be an integer in the array." },
  ],
};
