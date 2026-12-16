// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 179, title: "Largest Number", relation: 'similar_to', pattern: "order digits for the largest result" },
  { number: 321, title: "Create Maximum Number", relation: 'similar_to', pattern: "build the largest number from digits" },
  { number: 75, title: "Sort Colors", relation: 'similar_to', pattern: "group items by category" },
];

export const template = {
  category: "Sorting",
  pattern: "Sort each parity group",
  templateName: "largest-number-after-digit-swaps-by-parity",
  title: "Largest Number After Digit Swaps by Parity",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other groups", text: "Use another class such as digit position instead of parity." },
    { name: "Smallest number", text: "Sort ascending to get the smallest result." },
  ],
  patterns: [
    { name: "Two queues", text: "Keep a sorted list of odd digits and one of even digits." },
    { name: "Refill by parity", text: "Each position takes the next largest digit of its own parity." },
  ],
};
