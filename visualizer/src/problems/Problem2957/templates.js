import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "remove-adjacent-almost-equal-characters",
  title: "Remove Adjacent Almost-Equal Characters",
  similarProblems: [
    { number: 1578, title: "Minimum Time to Make Rope Colorful", relation: "similar_to", pattern: "scan adjacent equal items and remove one" },
    { number: 1957, title: "Delete Characters to Make Fancy String", relation: "similar_to", pattern: "scan and fix adjacent repeats" },
  ],
  code: python,
  commonChanges: [
    { name: "Other closeness rule", text: "Change the almost-equal test to a different gap in letters." },
    { name: "Return the string", text: "To return the fixed string, replace each skipped character with a letter that fits both neighbours." },
  ],
  patterns: [
    { name: "Remove Adjacent Almost-Equal Characters", text: "Scan left to right; when a letter is almost equal to the one before it, change it and forget the old letter." },
    { name: "Skip after a change", text: "After changing a letter, skip the next comparison since the changed letter is treated as free." },
    { name: "Almost equal", text: "Letters are almost equal when their codes differ by 0 or 1." },
  ],
};
