import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Smallest value that still fits",
  templateName: "minimum-capacity-box",
  title: "Minimum Capacity Box",
  similarProblems: [
    { number: 744, title: "Find Smallest Letter Greater Than Target", relation: "similar_to", pattern: "smallest candidate above a threshold" },
    { number: 1475, title: "Final Prices With a Special Discount in a Shop", relation: "similar_to", pattern: "pick a nearby qualifying element" },
  ],
  code: python,
  commonChanges: [
    { name: "Closest fit by sorting", text: "Sort by capacity and binary search when there are many queries." },
    { name: "Tie rule", text: "Use the highest index on a tie by changing the strict < to <=." },
    { name: "Largest box", text: "Keep the largest cap that fits to get the loosest choice." },
  ],
  patterns: [
    { name: "Track the best index", text: "Keep the index with the least capacity that is still at least the item size." },
    { name: "No fit", text: "If no box is big enough, return -1." },
  ],
};
