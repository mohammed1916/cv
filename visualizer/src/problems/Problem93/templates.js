// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 131, title: "Palindrome Partitioning", relation: "similar_to", pattern: "cut a string into valid pieces" },
  { number: 17, title: "Letter Combinations of a Phone Number", relation: "similar_to", pattern: "build answers one choice at a time" },
  { number: 140, title: "Word Break II", relation: "similar_to", pattern: "enumerate every valid segmentation" },
];

export const template = {
  category: "Backtracking",
  pattern: "Cut points with pruning",
  templateName: "segment-backtracking",
  title: "Restore IP Addresses",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Part count", text: "Change the required number of parts and the length cap together." },
    { name: "Validity test", text: "Swap the 0 to 255 test for the new rule on each piece." },
  ],
  patterns: [
    { name: "Choose, recurse, undo", text: "Add one piece, recurse on the rest, then remove it." },
    { name: "Prune early", text: "Stop when remaining digits cannot fill the remaining parts." },
  ],
};
