// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3265, title: "Count Almost Equal Pairs I", relation: "similar_to", pattern: "same idea with one swap" },
  { number: 1790, title: "Check if One String Swap Can Make Strings Equal", relation: "similar_to", pattern: "equality after a swap" },
];

export const template = {
  category: "Array",
  pattern: "Enumerate two-swap reachable numbers",
  templateName: "count-almost-equal-pairs-ii",
  title: "Count Almost Equal Pairs II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Swap count", text: "Change the number of allowed swaps; each one expands the reachable set." },
    { name: "Digit width", text: "Pad every number to the same width so zeros can move." },
    { name: "One side only", text: "Allow swaps on either number of the pair, since the pair is unordered." },
  ],
  patterns: [
    { name: "Two-swap set", text: "Build all numbers reachable with up to two digit swaps." },
    { name: "Count in a map", text: "Count earlier numbers in a map and add the matches for each new number." },
  ],
};
