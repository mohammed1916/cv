// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Repeated leftmost-pair removal",
  templateName: "merge-close-characters-ii",
  title: "Merge Close Characters II",
  similarProblems: [
    { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: "similar_to", pattern: "repeatedly delete equal letters until none are left" },
    { number: 1209, title: "Remove All Adjacent Duplicates in String II", relation: "similar_to", pattern: "repeated deletion where the rule depends on a distance or count" },
  ],
  code: python,
  commonChanges: [
    { name: "Which letter goes", text: "Here the right letter of the pair is deleted. Delete the left one instead and the scan start moves." },
    { name: "Distance limit", text: "The window k decides how far apart two equal letters may be; k = 1 gives plain adjacent duplicates." },
    { name: "Stack version", text: "For a stack-friendly rule, process letters left to right once instead of rescanning after each removal." },
  ],
  patterns: [
    { name: "Leftmost pair first", text: "Find the leftmost close equal pair, delete its right letter, then repeat on the shorter string." },
    { name: "Window of k", text: "For each letter, look only at the next k letters for a match." },
    { name: "Stop when none", text: "When no close equal pair remains, the current string is the answer." },
  ],
};
