// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL",
  pattern: "Window over dates",
  templateName: "problem1321-window-over-dates",
  title: "Restaurant Growth",
  similarProblems: [
    { number: 1204, title: "Last Person to Fit in the Bus", relation: 'similar_to', pattern: "running total window function" },
    { number: 534, title: "Game Play Analysis III", relation: 'similar_to', pattern: "cumulative sum per row" },
  ],
  code: python,
  commonChanges: [
    { name: "Window size", text: "Change 7 days to another window length." },
    { name: "Rounding", text: "Round the average to two decimals." },
  ],
  patterns: [
    { name: "Group by date", text: "Add up payments for each date first." },
    { name: "Rolling frame", text: "Use a frame of the six preceding rows plus the current one." },
  ],
};
