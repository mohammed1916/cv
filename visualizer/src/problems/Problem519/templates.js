// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash map and randomness",
  pattern: "Virtual shuffle with swaps",
  templateName: "virtual-shuffle-with-swaps",
  title: "Random Flip Matrix",
  similarProblems: [
    { number: 528, title: "Random Pick with Weight", relation: 'similar_to', pattern: "virtual shuffle with swaps" },
    { number: 380, title: "Insert Delete GetRandom O(1)", relation: 'similar_to', pattern: "virtual shuffle with swaps" },
  ],
  code: python,
  commonChanges: [
    { name: "Reset", text: "Clear the map to restore all cells." },
    { name: "Mapping", text: "Flatten the matrix to indexes and map back with division and modulo." },
  ],
  patterns: [
    { name: "Sparse swap map", text: "Store only the swapped slots rather than the whole matrix." },
    { name: "Shrinking range", text: "Reduce the random range after each flip so no cell repeats." },
  ],
};
