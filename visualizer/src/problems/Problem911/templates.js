// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Precompute then search",
  templateName: "problem911-precompute-then-search",
  title: "Online Election",
  similarProblems: [
    { number: 981, title: "Time Based Key-Value Store", relation: 'similar_to', pattern: "binary search over timestamps" },
    { number: 35, title: "Search Insert Position", relation: 'similar_to', pattern: "find the last position not above a target" },
  ],
  code: python,
  commonChanges: [
    { name: "Tie rule", text: "Change the tie-break when two candidates share a count; the precomputed leader list is where it lives." },
    { name: "Query type", text: "A different query form still searches the same sorted times." },
  ],
  patterns: [
    { name: "Leader per time", text: "Store the winner after each event once, then every query is a lookup." },
    { name: "Rightmost not above", text: "Binary search for the last time at or before the query." },
  ],
};
