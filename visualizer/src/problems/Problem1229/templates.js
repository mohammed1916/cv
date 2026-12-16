// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Two Pointers",
  pattern: "Two sorted lists with overlap",
  templateName: "problem1229-main",
  title: "Meeting Scheduler",
  similarProblems: [
    {
      "number": 986,
      "title": "Interval List Intersections",
      "relation": "similar_to",
      "pattern": "two pointers over sorted slots"
    },
    {
      "number": 56,
      "title": "Merge Intervals",
      "relation": "similar_to",
      "pattern": "overlapping ranges"
    }
  ],
  code: python,
  commonChanges: [
    { name: "More people", text: "With three people, intersect pairwise or keep a running overlap." },
    { name: "Longest overlap", text: "Track the maximum overlap length instead of returning the first." },
  ],
  patterns: [
    { name: "Advance the earlier end", text: "The slot that ends first cannot overlap anything later, so move past it." },
    { name: "Overlap formula", text: "The overlap is the later start up to the earlier end." },
  ],
};
