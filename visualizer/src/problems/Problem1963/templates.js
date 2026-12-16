// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Track the running balance and count unmatched closing brackets.
import { python } from './algorithm';

const SIMILAR = [
  { number: 921, title: "Minimum Add to Make Parentheses Valid", relation: 'similar_to', pattern: "counts unmatched brackets" },
  { number: 1249, title: "Minimum Remove to Make Valid Parentheses", relation: 'similar_to', pattern: "balance tracking" },
];

export const template = {
  category: "Greedy scan",
  pattern: "Balance counter",
  templateName: "bracket-balance-swaps",
  title: "Minimum swaps to balance",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More bracket types", text: "Use a stack when there are several bracket kinds." },
    { name: "Insertions", text: "Count insertions rather than swaps from the same unmatched count." },
  ],
  patterns: [
    { name: "Unmatched closers", text: "Each swap fixes two unmatched closers." },
    { name: "Ceiling half", text: "Swaps equal the unmatched closers halved, rounded up." },
  ],
};
