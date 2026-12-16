import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Peak counts with point updates",
  templateName: "peaks-in-array-ii",
  title: "Peaks in Array II",
  similarProblems: [
    { number: 3187, title: "Peaks in Array", relation: "variation_of", pattern: "count peaks in a range while single values change" },
    { number: 307, title: "Range Sum Query - Mutable", relation: "similar_to", pattern: "range counts with point updates, usually a Fenwick tree" },
  ],
  code: python,
  commonChanges: [
    { name: "Fenwick tree", text: "Here a query rescans its range. Store peaks as 0/1 in a Fenwick tree to get log time per query and update." },
    { name: "Update touches three", text: "Changing one value can change whether it and its two neighbours are peaks, so recompute only those three." },
    { name: "Different range rule", text: "Here an update also uses the gap to the nearest peak; change that count line if the rule changes." },
  ],
  patterns: [
    { name: "Peak flags", text: "Store which positions are peaks and recompute only the changed one and its two neighbours after an update." },
    { name: "Ends are never peaks", text: "The first and last position have only one neighbour, so they cannot be peaks." },
    { name: "Range query", text: "Scan the queried range using the peak flags, counting what the rule asks for at each step." },
  ],
};
