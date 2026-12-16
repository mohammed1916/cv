// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sorted triples.
import { python } from './algorithm';

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "greedy on a sorted array" },
  { number: 561, title: "Array Partition", relation: 'similar_to', pattern: "pairing sorted values" },
];

export const template = {
  category: "Greedy",
  pattern: "Sorted triples",
  templateName: "sorted-triples",
  title: "Maximum Number of Coins You Can Get",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pairs", text: "Group piles in pairs and pick the smaller of each." },
    { name: "Other share", text: "Change which rank in the triple you take." },
  ],
  patterns: [
    { name: "Sort descending", text: "The largest piles are best for you and the other player." },
    { name: "Skip by two", text: "Take every second pile from the top." },
  ],
};
