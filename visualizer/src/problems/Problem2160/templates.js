// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Split four digits into two numbers using every digit once, with the smallest possible sum.
import { python } from './algorithm';

const SIMILAR = [
  { number: 179, title: "Largest Number", relation: 'similar_to', pattern: "arrange digits for an extreme value" },
  { number: 258, title: "Add Digits", relation: 'similar_to', pattern: "work on the digits" },
  { number: 670, title: "Maximum Swap", relation: 'similar_to', pattern: "rearrange digits" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort digits and deal",
  templateName: "sort-and-deal",
  title: "Minimum Sum of Four Digit Number After Splitting Digits",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More digits", text: "Deal into more numbers round robin." },
    { name: "Largest sum", text: "Reverse the sort order." },
  ],
  patterns: [
    { name: "Sort digits", text: "Order the digits first." },
    { name: "Alternate placement", text: "Give each number a digit in turn." },
  ],
};
