import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Cost table per residue and parity",
  templateName: "approach-residue-pricing-with-pair-search",
  title: "Minimum Operations to Make Array Modulo Alternating II",
  similarProblems: [
    { number: 2170, title: "Minimum Operations to Make the Array Alternating", relation: "similar_to", pattern: "two interleaved positions each pick a value" },
    { number: 1827, title: "Minimum Operations to Make the Array Increasing", relation: "similar_to", pattern: "cost to adjust each element to a pattern" },
    { number: 462, title: "Minimum Moves to Equal Array Elements II", relation: "similar_to", pattern: "cost of moving values to one shared target" },
  ],
  code: python,
  commonChanges: [
    { name: "Not necessarily different", text: "Allow the same residue and take the minimum of the two tables." },
    { name: "Linear moves", text: "Use plain distance instead of cyclic distance when values do not wrap." },
    { name: "Faster choice", text: "Keep the two best entries in each table to choose different residues in O(k)." },
  ],
  patterns: [
    { name: "Cyclic distance", text: "The cost to move x to residue r is min(d, k - d), where d is the forward gap." },
    { name: "Different residues", text: "Choose one residue for even positions and a different one for odd positions." },
  ],
};
