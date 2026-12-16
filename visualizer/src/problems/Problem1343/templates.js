// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Fixed window with a running sum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 643, title: "Maximum Average Subarray I", relation: "similar_to", pattern: "the same fixed window, tracking the best average" },
  { number: 1456, title: "Maximum Number of Vowels in a Substring of Given Length", relation: "similar_to", pattern: "fixed window with a running count" },
  { number: 1052, title: "Grumpy Bookstore Owner", relation: "similar_to", pattern: "fixed window added to a baseline" },
];

export const template = {
  category: "Sliding Window",
  pattern: "Fixed window with a running sum",
  templateName: "fixed-window-with-a-running-sum",
  title: "Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Statistic", text: "Track a count or maximum instead of a sum." },
    { name: "Condition", text: "Compare the window to a different bound." },
  ],
  patterns: [
    { name: "Add then drop", text: "Update by one entry in and one entry out instead of re-summing." },
    { name: "Compare sums", text: "Multiply the threshold by k to avoid fractions." },
  ],
};
