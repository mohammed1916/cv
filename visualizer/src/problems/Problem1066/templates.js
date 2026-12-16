// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Bitmask DP",
  pattern: "Used-bike mask",
  templateName: "problem1066-used-bike-mask",
  title: "Campus bikes II",
  similarProblems: [
    { number: 943, title: "Find the Shortest Superstring", relation: 'similar_to', pattern: "bitmask over used items" },
    { number: 847, title: "Shortest Path Visiting All Nodes", relation: 'similar_to', pattern: "state is the set of visited items" },
  ],
  code: python,
  commonChanges: [
    { name: "State", text: "The mask records which bikes are taken." },
    { name: "Order", text: "Assign workers in index order so each mask has a known worker." },
  ],
  patterns: [
    { name: "Bitmask DP", text: "dp of mask is the best cost after assigning the first popcount workers." },
    { name: "Try each free bike", text: "Loop over unused bits and add the distance." },
  ],
};
