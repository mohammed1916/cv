// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Count and average",
  templateName: "problem1132-count-and-average",
  title: "Reported posts II",
  similarProblems: [
    { number: 1113, title: "Reported Posts", relation: 'similar_to', pattern: "filter and group" },
    { number: 1107, title: "New Users Daily Count", relation: 'similar_to', pattern: "group by date" },
  ],
  code: python,
  commonChanges: [
    { name: "Rounding", text: "Round to two decimals." },
    { name: "Join", text: "Join reported posts with removals." },
  ],
  patterns: [
    { name: "Daily ratio", text: "Compute the ratio per day first." },
    { name: "Average", text: "Average the daily ratios." },
  ],
};
