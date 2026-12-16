// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort and interleave small and large values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 324, title: "Wiggle Sort II", relation: 'similar_to', pattern: "rearranges into alternating order" },
  { number: 280, title: "Wiggle Sort", relation: 'similar_to', pattern: "alternating smaller and larger values" },
];

export const template = {
  category: "Sorting",
  pattern: "Sort and interleave halves",
  templateName: "sort-interleave",
  title: "No element equals neighbour average",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Allow duplicates", text: "Handle equal values with the wiggle layout." },
    { name: "Another rule", text: "Change the forbidden relation between a value and its neighbours." },
  ],
  patterns: [
    { name: "Alternate low high", text: "Peaks and valleys cannot equal the average." },
    { name: "Sort first", text: "Sorted halves interleave cleanly." },
  ],
};
