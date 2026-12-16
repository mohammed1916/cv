// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: merged busy time.
import { python } from './algorithm'

const SIMILAR = [
  { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "same merged busy time idea" },
  { number: 253, title: "Meeting Rooms II", relation: 'similar_to', pattern: "same merged busy time idea" },
];

export const template = {
  category: "Intervals",
  pattern: "Merged busy time",
  templateName: "merge-busy-gaps",
  title: "Employee Free Time",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Output", text: "Return gaps as intervals." },
    { name: "Merging order", text: "Use sorting or a heap across lists." },
  ],
  patterns: [
    { name: "Flatten and sort", text: "Combine all schedules by start time." },
    { name: "Gap between merges", text: "Free time is the space between merged blocks." },
  ],
};
