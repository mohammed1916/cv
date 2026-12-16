// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Digit by digit with carry",
  templateName: "problem1073-digit-by-digit-with-carry",
  title: "Adding two negabinary numbers",
  similarProblems: [
    { number: 1017, title: "Convert to Base -2", relation: 'similar_to', pattern: "work in base minus two" },
    { number: 67, title: "Add Binary", relation: 'similar_to', pattern: "add digit by digit with a carry" },
  ],
  code: python,
  commonChanges: [
    { name: "Carry rule", text: "The carry flips sign when it moves to the next digit." },
    { name: "Strip zeros", text: "Remove leading zeros from the answer." },
  ],
  patterns: [
    { name: "Right to left", text: "Add digits from the least significant end." },
    { name: "Negative base", text: "Carry is minus the quotient by two." },
  ],
};
