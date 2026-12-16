// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Reverse union-find',
  templateName: 'approach-reverse-union-find',
  title: 'Maximum Segment Sum After Removals',
  similarProblems: [
    { number: 1970, title: "Last Day Where You Can Still Cross", relation: "similar_to", pattern: "reverse an order of changes and use union-find" },
    { number: 305, title: "Number of Islands II", relation: "similar_to", pattern: "union-find while adding cells" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Heap version", text: "Track segment sums in a max heap with lazy deletion instead of reversing." },
    { name: "Min version", text: "Change the answer to keep a minimum among segments." },
  ],
  patterns: [
    { name: "Reverse order", text: "Add values back from last removal to first." },
    { name: "Merge neighbours", text: "On each add, merge with an existing left and right segment and update the best sum." },
  ],
};
