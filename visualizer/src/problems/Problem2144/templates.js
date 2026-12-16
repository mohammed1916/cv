// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Buy every candy at the lowest cost when two paid candies let you take one free candy that costs no more.
import { python } from './algorithm';

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "sort then match greedily" },
  { number: 561, title: "Array Partition", relation: 'similar_to', pattern: "sort and pick in groups" },
  { number: 1029, title: "Two City Scheduling", relation: 'similar_to', pattern: "greedy over a sort" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort descending, skip every third",
  templateName: "sorted-skip-third",
  title: "Minimum Cost of Buying Candies With Discount",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Buy two get one", text: "Skip every other item instead of every third." },
    { name: "Cheapest free", text: "Sort ascending and adjust the group choice." },
  ],
  patterns: [
    { name: "Sort by cost", text: "Order from the largest cost." },
    { name: "Skip by index", text: "Skip positions with remainder two." },
  ],
};
