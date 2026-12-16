// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Best earlier term",
  templateName: "problem1014-best-earlier-term",
  title: "Best Sightseeing Pair",
  similarProblems: [
    { number: 121, title: "Best Time to Buy and Sell Stock", relation: 'similar_to', pattern: "best earlier value for each position" },
    { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "running best ending here" },
  ],
  code: python,
  commonChanges: [
    { name: "Split score", text: "Write the score as (a[i] + i) + (a[j] - j)." },
    { name: "Order", text: "Keep the best a[i] + i seen so far." },
  ],
  patterns: [
    { name: "One pass", text: "Track the best left term while scanning right." },
    { name: "Decay", text: "The left term loses one per step, so add the offset when updating." },
  ],
};
