// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: swap partner in.
import { python } from './algorithm'

const SIMILAR = [
  { number: 41, title: "First Missing Positive", relation: 'similar_to', pattern: "same swap partner in idea" },
  { number: 1202, title: "Smallest String With Swaps", relation: 'similar_to', pattern: "same swap partner in idea" },
];

export const template = {
  category: "Greedy",
  pattern: "Swap partner in",
  templateName: "greedy-partner-swap",
  title: "Couples Holding Hands",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Partner id", text: "Partner of x is x xor one." },
    { name: "Position map", text: "Keep where each person sits to swap in constant time." },
  ],
  patterns: [
    { name: "Cycle view", text: "Each cycle of length k needs k minus one swaps." },
    { name: "Seat pairs", text: "Process two seats at a time." },
  ],
};
