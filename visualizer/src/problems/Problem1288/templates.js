// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Intervals",
  pattern: "Sort then sweep",
  templateName: "problem1288-main",
  title: "Remove Covered Intervals",
  similarProblems: [
    {
      "number": 56,
      "title": "Merge Intervals",
      "relation": "similar_to",
      "pattern": "sorted sweep over intervals"
    },
    {
      "number": 435,
      "title": "Non-overlapping Intervals",
      "relation": "similar_to",
      "pattern": "sorted greedy on intervals"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Merge instead", text: "Merge overlapping intervals rather than drop covered ones." },
    { name: "Count removals", text: "Return the number removed rather than kept." },
  ],
  patterns: [
    { name: "Sort by start, then end descending", text: "Longer intervals with the same start come first." },
    { name: "Track the max end", text: "An interval is covered if its end does not exceed the max end." },
  ],
};
