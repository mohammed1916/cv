import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "String",
  pattern: "Repeated merge simulation",
  templateName: "last-seen-merge",
  title: "Merge close characters",
  similarProblems: [
    { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: "similar_to", pattern: "repeatedly remove equal characters" },
    { number: 1209, title: "Remove All Adjacent Duplicates in String II", relation: "similar_to", pattern: "merge matching characters under a distance rule" },
    { number: 316, title: "Remove Duplicate Letters", relation: "similar_to", pattern: "remove repeated letters from a string" },
  ],
  code: python,
  commonChanges: [
    { name: "Adjacent only", text: "Set k to 1 and this is a plain adjacent-duplicate removal." },
    { name: "Delete the left one", text: "Delete the left character instead; the final string can differ." },
    { name: "Count merges", text: "Return the number of deletions instead of the string." },
  ],
  patterns: [
    { name: "Lowest pair first", text: "Scan left positions in order and take the first equal pair within k." },
    { name: "Restart after each merge", text: "Because indices shift after a deletion, rescan from the start." },
  ],
};
