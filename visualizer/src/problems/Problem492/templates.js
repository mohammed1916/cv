// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Divisor near the square root",
  templateName: "divisor-near-the-square-root",
  title: "Construct the Rectangle",
  similarProblems: [
    { number: 69, title: "Sqrt(x)", relation: 'similar_to', pattern: "divisor near the square root" },
    { number: 1492, title: "The kth Factor of n", relation: 'similar_to', pattern: "divisor near the square root" },
  ],
  code: python,
  commonChanges: [
    { name: "Target shape", text: "Change the closeness goal to another aspect ratio." },
    { name: "Search start", text: "Start at floor of the square root, not at one." },
  ],
  patterns: [
    { name: "Factor pairs", text: "Every divisor below the root pairs with one above it." },
    { name: "First hit wins", text: "The first divisor found going down gives the closest pair." },
  ],
};
