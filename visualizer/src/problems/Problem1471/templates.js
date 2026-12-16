// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compare both ends of a sorted array.
import { python } from './algorithm';

const SIMILAR = [
  { number: 658, title: "Find K Closest Elements", relation: 'similar_to', pattern: "ranking by distance with ties" },
  { number: 215, title: "Kth Largest Element in an Array", relation: 'similar_to', pattern: "picking values after a sort" },
  { number: 347, title: "Top K Frequent Elements", relation: 'similar_to', pattern: "selecting k items by a rank" },
];

export const template = {
  category: "Two pointers",
  pattern: "Compare both ends of a sorted array",
  templateName: "two-ends-strength",
  title: "The k Strongest Values in an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Closest instead", text: "Take values closest to the median by comparing inward." },
    { name: "Other centre", text: "Replace the median with the mean." },
  ],
  patterns: [
    { name: "Sort first", text: "Strength depends on the sorted order." },
    { name: "Compare ends", text: "The strongest value is at the left or right end." },
  ],
};
