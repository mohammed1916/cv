// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sorting",
  pattern: "Sort with original indexes",
  templateName: "sort-with-original-indexes",
  title: "Relative Ranks",
  similarProblems: [
    { number: 215, title: "Kth Largest Element in an Array", relation: 'similar_to', pattern: "sort with original indexes" },
    { number: 347, title: "Top K Frequent Elements", relation: 'similar_to', pattern: "sort with original indexes" },
  ],
  code: python,
  commonChanges: [
    { name: "Label set", text: "Change the medal labels or count." },
    { name: "Ties", text: "With distinct scores no tie rule is needed, otherwise share a rank." },
  ],
  patterns: [
    { name: "Index pairs", text: "Sort pairs of score and index so ranks go back to the original place." },
    { name: "Write back", text: "Fill the answer array by original index." },
  ],
};
