// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Digit addition with carry",
  templateName: "problem989-digit-addition-with-carry",
  title: "Add to Array-Form of Integer",
  similarProblems: [
    { number: 66, title: "Plus One", relation: 'similar_to', pattern: "add with carry" },
    { number: 2, title: "Add Two Numbers", relation: 'similar_to', pattern: "digit by digit sums" },
    { number: 415, title: "Add Strings", relation: 'similar_to', pattern: "add large numbers as strings" },
  ],
  code: python,
  commonChanges: [
    { name: "Carry past front", text: "If a carry remains at the front, insert it as a new digit." },
    { name: "Second number", text: "Treat the added integer as a source of digits from the right." },
  ],
  patterns: [
    { name: "Right to left", text: "Add digit by digit with a carry." },
    { name: "Reverse at the end", text: "Build the digits in reverse, then reverse the list." },
  ],
};
