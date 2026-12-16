// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Intervals",
  pattern: "Cut one interval",
  templateName: "problem1272-main",
  title: "Remove Interval",
  similarProblems: [
    {
      "number": 57,
      "title": "Insert Interval",
      "relation": "similar_to",
      "pattern": "edit a sorted interval list"
    },
    {
      "number": 986,
      "title": "Interval List Intersections",
      "relation": "similar_to",
      "pattern": "overlap of sorted ranges"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Several removals", text: "Apply the cut for each removed interval in turn." },
    { name: "Closed intervals", text: "Adjust the edge comparisons for closed bounds." },
  ],
  patterns: [
    { name: "Three cases", text: "No overlap, left piece, right piece." },
    { name: "Sorted order", text: "Sorted input lets one pass keep the order." },
  ],
};
