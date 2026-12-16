// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort numbers by the value their digits map to, keeping equal mapped values in original order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1636, title: "Sort Array by Increasing Frequency", relation: 'similar_to', pattern: "sort by a computed key" },
  { number: 912, title: "Sort an Array", relation: 'similar_to', pattern: "sorting" },
  { number: 179, title: "Largest Number", relation: 'similar_to', pattern: "custom ordering" },
];

export const template = {
  category: "Sorting",
  pattern: "Sort by a computed key",
  templateName: "sort-by-mapped-key",
  title: "Sort the Jumbled Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Descending", text: "Reverse the order." },
    { name: "Output the mapped values", text: "Return the mapped numbers." },
  ],
  patterns: [
    { name: "Compute key", text: "Calculate the mapped number for each value." },
    { name: "Stable sort", text: "Equal keys keep their order." },
  ],
};
