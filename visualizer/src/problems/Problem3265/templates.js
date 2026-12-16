// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3267, title: "Count Almost Equal Pairs II", relation: "similar_to", pattern: "same idea with two allowed swaps" },
  { number: 1790, title: "Check if One String Swap Can Make Strings Equal", relation: "similar_to", pattern: "equality after one swap" },
];

export const template = {
  category: "Hash Table",
  pattern: "Reach each number by one swap",
  templateName: "one-swap-reachable-set",
  title: "Count Almost Equal Pairs I",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More swaps", text: "Allow two swaps by expanding the reachable set one more round." },
    { name: "Leading zeros", text: "Pad the numbers to the same width, because a swap can move a zero to the front." },
    { name: "Faster counting", text: "Count each number reachable set in a map instead of testing every earlier value." },
  ],
  patterns: [
    { name: "Reachable set", text: "For each number list every value one swap can produce." },
    { name: "Pair test", text: "A pair counts when the earlier number lies in the reachable set of the later one." },
  ],
};
