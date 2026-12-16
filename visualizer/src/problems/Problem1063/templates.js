// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Monotonic stack",
  pattern: "Increasing stack",
  templateName: "problem1063-increasing-stack",
  title: "Number of valid subarrays",
  similarProblems: [
    { number: 496, title: "Next Greater Element I", relation: 'similar_to', pattern: "monotonic stack for next smaller or greater" },
    { number: 739, title: "Daily Temperatures", relation: 'similar_to', pattern: "distance to the next larger value" },
  ],
  code: python,
  commonChanges: [
    { name: "Direction", text: "Next larger instead of next smaller flips the comparison." },
    { name: "Counting", text: "Add the stack size, or distance to next smaller, per start." },
  ],
  patterns: [
    { name: "Stack of starts", text: "Keep indices whose values are increasing." },
    { name: "Count per element", text: "Each element contributes the number of valid ends." },
  ],
};
