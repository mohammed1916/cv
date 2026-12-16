// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sorting",
  pattern: "Sorted neighbor gaps with wrap",
  templateName: "sorted-neighbor-gaps-with-wrap",
  title: "Minimum Time Difference",
  similarProblems: [
    { number: 252, title: "Meeting Rooms", relation: 'similar_to', pattern: "sorted neighbor gaps with wrap" },
    { number: 164, title: "Maximum Gap", relation: 'similar_to', pattern: "sorted neighbor gaps with wrap" },
  ],
  code: python,
  commonChanges: [
    { name: "Cycle length", text: "Change the cycle length to another period." },
    { name: "Duplicates", text: "Two equal times give a gap of zero right away." },
  ],
  patterns: [
    { name: "Minutes of day", text: "Turn each time into a number from 0 to 1439." },
    { name: "Circular gap", text: "Also compare the last time with the first plus a full day." },
  ],
};
