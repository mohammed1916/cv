// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Single pass count max.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1464, title: "Maximum Product of Two Elements in an Array", relation: 'similar_to', pattern: "track the maximum" },
  { number: 1913, title: "Maximum Product Difference Between Two Pairs", relation: 'similar_to', pattern: "extremes" },
];

export const template = {
  category: "Array",
  pattern: "Single pass count max",
  templateName: 'problem1725-main',
  title: "Number Of Rectangles That Can Form The Largest Square",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Value", text: "Use max of sides instead of min." },
    { name: "Result", text: "Return the max only." },
  ],
  patterns: [
    { name: "min of sides", text: "Square side." },
    { name: "Reset on bigger", text: "Restart count." },
  ],
};
