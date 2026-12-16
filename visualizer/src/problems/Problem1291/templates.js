// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Generate by window",
  templateName: "problem1291-main",
  title: "Sequential Digits",
  similarProblems: [
    {
      "number": 17,
      "title": "Letter Combinations of a Phone Number",
      "relation": "similar_to",
      "pattern": "generated candidates"
    },
    {
      "number": 401,
      "title": "Binary Watch",
      "relation": "similar_to",
      "pattern": "generate candidates and filter"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Descending digits", text: "Slide a window over 987654321 instead." },
    { name: "Longer range", text: "Generate by length and stop when above the high." },
  ],
  patterns: [
    { name: "Fixed digit string", text: "Every answer is a slice of 123456789." },
    { name: "Range filter", text: "Keep slices inside the bounds." },
  ],
};
