// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Count by letter frequency",
  templateName: "problem1079-count-by-letter-frequency",
  title: "Letter tile possibilities",
  similarProblems: [
    { number: 47, title: "Permutations II", relation: 'similar_to', pattern: "avoid duplicates with counts" },
    { number: 90, title: "Subsets II", relation: 'similar_to', pattern: "skip equal choices at the same level" },
  ],
  code: python,
  commonChanges: [
    { name: "Duplicates", text: "Track letter counts so equal tiles do not branch twice." },
    { name: "Count only", text: "Add one at each node without building strings." },
  ],
  patterns: [
    { name: "Count array", text: "Loop over letters with a positive count." },
    { name: "Choose, recurse, undo", text: "Reduce the count, recurse, then restore it." },
  ],
};
