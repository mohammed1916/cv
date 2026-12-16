// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Prefix counts of values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 315, title: "Count of Smaller Numbers After Self", relation: "variation_of", pattern: "same count, restricted to later positions" },
  { number: 1122, title: "Relative Sort Array", relation: "similar_to", pattern: "order by counts of small values" },
  { number: 1051, title: "Height Checker", relation: "similar_to", pattern: "compare against the sorted order" },
];

export const template = {
  category: "Counting Sort Idea",
  pattern: "Prefix counts of values",
  templateName: "prefix-counts-of-values",
  title: "How Many Numbers Are Smaller Than the Current Number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Restriction", text: "Count only to the right or left for position-aware versions." },
    { name: "Value range", text: "Counting needs a small range of values." },
  ],
  patterns: [
    { name: "Prefix of counts", text: "The number of smaller values is a running total." },
    { name: "Index into counts", text: "Each value looks up its answer in the table." },
  ],
};
