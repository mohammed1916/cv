// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Start at the first digit that improves and continue while it does not shrink.
import { python } from './algorithm';

const SIMILAR = [
  { number: 670, title: "Maximum Swap", relation: 'similar_to', pattern: "one greedy change to maximise a number" },
  { number: 402, title: "Remove K Digits", relation: 'similar_to', pattern: "decides digits left to right" },
];

export const template = {
  category: "Greedy on digits",
  pattern: "Single window greedy",
  templateName: "greedy-digit-window",
  title: "Largest number after one mutation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Allow k windows", text: "Repeat the window rule for each allowed mutation, with care about overlap." },
    { name: "Minimise", text: "Reverse the comparisons to start at the first digit that gets smaller." },
  ],
  patterns: [
    { name: "First improving digit", text: "The window must begin where the mapped digit is larger." },
    { name: "Stop when worse", text: "Once the mapped digit is smaller, the window ends." },
  ],
};
