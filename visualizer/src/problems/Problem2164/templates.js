// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort the even-index values ascending and the odd-index values descending.
import { python } from './algorithm';

const SIMILAR = [
  { number: 905, title: "Sort Array By Parity", relation: 'similar_to', pattern: "split by index parity" },
  { number: 922, title: "Sort Array By Parity II", relation: 'similar_to', pattern: "arrange by position parity" },
  { number: 912, title: "Sort an Array", relation: 'similar_to', pattern: "sorting" },
];

export const template = {
  category: "Sorting",
  pattern: "Split by index parity",
  templateName: "parity-lanes",
  title: "Sort Even and Odd Indices Independently",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different classes", text: "Group by index modulo k." },
    { name: "Same direction", text: "Sort both ascending." },
  ],
  patterns: [
    { name: "Two lists", text: "Collect each class on its own." },
    { name: "Interleave back", text: "Write sorted values back to their indices." },
  ],
};
