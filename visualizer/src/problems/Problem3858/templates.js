import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Bit Manipulation",
  pattern: "Clear bits from the top",
  templateName: "bitwise-or-choice",
  title: "Minimum bitwise OR from grid",
  similarProblems: [
    { number: 1318, title: "Minimum Flips to Make a OR b Equal to c", relation: "similar_to", pattern: "reason bit by bit about an OR" },
    { number: 421, title: "Maximum XOR of Two Numbers in an Array", relation: "similar_to", pattern: "decide the answer greedily one bit at a time" },
    { number: 2429, title: "Minimize XOR", relation: "similar_to", pattern: "build the best number greedily by bit position" },
  ],
  code: python,
  commonChanges: [
    { name: "Maximise instead", text: "Greedily set bits instead, checking that a choice remains for every row." },
    { name: "Pick per column", text: "If each column must contribute a value, apply the same test per column." },
    { name: "AND objective", text: "Replace OR with AND and reverse the direction of the bit test." },
  ],
  patterns: [
    { name: "Try to remove a bit", text: "Clear a bit from the answer if every row still has a value that fits inside the new mask." },
    { name: "Top bit first", text: "High bits dominate, so decide them first." },
  ],
};
