// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Gaps and islands",
  templateName: "problem1285-main",
  title: "Find the Start and End Number of Continuous Ranges",
  similarProblems: [
    {
      "number": 180,
      "title": "Consecutive Numbers",
      "relation": "similar_to",
      "pattern": "runs of consecutive values"
    },
    {
      "number": 601,
      "title": "Human Traffic of Stadium",
      "relation": "similar_to",
      "pattern": "consecutive groups"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Gap size", text: "Allow gaps up to a fixed size when forming runs." },
    { name: "Dates", text: "Use day numbers in place of ids." },
  ],
  patterns: [
    { name: "Subtract the rank", text: "A shared difference between id and rank marks one run." },
    { name: "Group by that key", text: "Take the min and max per key." },
  ],
};
