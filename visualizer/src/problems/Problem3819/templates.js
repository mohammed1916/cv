import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Rotate a filtered subsequence",
  templateName: "rotate-non-negative-elements",
  title: "Rotate Non Negative Elements",
  similarProblems: [
    { number: 189, title: "Rotate Array", relation: "variation_of", pattern: "rotate by k with a modulo on the length" },
    { number: 2149, title: "Rearrange Array Elements by Sign", relation: "similar_to", pattern: "split positions by value class, then write values back" },
  ],
  code: python,
  commonChanges: [
    { name: "Other filter", text: "Change the test (non-negative) to another class such as even values; the positions list changes only." },
    { name: "Rotate direction", text: "Swap the two slices to rotate right instead of left." },
    { name: "Reverse instead", text: "Write the selected values back in reverse order to get a reversal rule." },
  ],
  patterns: [
    { name: "Collect, transform, write back", text: "Record the positions that qualify, rotate their values, then write them into the same positions." },
    { name: "Edge cases", text: "No qualifying value leaves the array unchanged; k is reduced modulo the count of qualifying values." },
  ],
};
