// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sorting",
  pattern: "Sort distinct values",
  templateName: "problem1331-sort-distinct-values",
  title: "Rank Transform of an Array",
  similarProblems: [
    { number: 506, title: "Relative Ranks", relation: 'similar_to', pattern: "rank by sorted order" },
    { number: 1122, title: "Relative Sort Array", relation: 'similar_to', pattern: "custom ordering" },
  ],
  code: python,
  commonChanges: [
    { name: "Ties", text: "Equal values share a rank." },
    { name: "Distinct", text: "Rank by distinct sorted values." },
  ],
  patterns: [
    { name: "Unique and sort", text: "Remove duplicates, then sort." },
    { name: "Map to rank", text: "Look up each value in the rank map." },
  ],
};
