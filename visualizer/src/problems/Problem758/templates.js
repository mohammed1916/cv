// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: mark then merge.
import { python } from './algorithm'

const SIMILAR = [
  { number: 616, title: "Add Bold Tag in String", relation: 'similar_to', pattern: "same mark then merge idea" },
  { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "same mark then merge idea" },
];

export const template = {
  category: "Intervals",
  pattern: "Mark then merge",
  templateName: "interval-mark-merge",
  title: "Bold Words in String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Marking", text: "Use a boolean array over character positions." },
    { name: "Merging", text: "Join runs that touch or overlap." },
  ],
  patterns: [
    { name: "Boolean cover", text: "Set a flag for every matched character." },
    { name: "Emit tags", text: "Open a tag on a flag rise and close on a fall." },
  ],
};
