// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Turn each value into a prime bitmask and combine compatible masks.
import { python } from './algorithm';

const SIMILAR = [
  { number: 78, title: "Subsets", relation: 'similar_to', pattern: "subset enumeration" },
  { number: 1125, title: "Smallest Sufficient Team", relation: 'similar_to', pattern: "bitmask over a set" },
];

export const template = {
  category: "Bitmask DP",
  pattern: "Prime masks with counts",
  templateName: "prime-mask-dp",
  title: "Good subsets",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Larger range", text: "Use more primes in the mask." },
    { name: "Modulo", text: "Take each count modulo the required prime." },
  ],
  patterns: [
    { name: "Squarefree only", text: "A value with a repeated prime is skipped." },
    { name: "Count by value", text: "Group equal values and multiply by their count." },
  ],
};
