// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Trimmed mean.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1491, title: "Average Salary Excluding the Minimum and Maximum Salary", relation: 'similar_to', pattern: "removing extremes before averaging" },
  { number: 215, title: "Kth Largest Element in an Array", relation: 'similar_to', pattern: "order statistics" },
];

export const template = {
  category: "Sorting",
  pattern: "Trimmed mean",
  templateName: "trimmed-mean",
  title: "Mean of Array After Removing Some Elements",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different trim", text: "Change the percentage trimmed." },
    { name: "Median", text: "Use the middle value instead of the mean." },
  ],
  patterns: [
    { name: "Sort then slice", text: "Trimming is easy once sorted." },
    { name: "Average the middle", text: "Add the middle part and divide by its count." },
  ],
};
