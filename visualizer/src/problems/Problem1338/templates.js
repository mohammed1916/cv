// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Take the largest counts first.
import { python } from './algorithm';

const SIMILAR = [
  { number: 347, title: "Top K Frequent Elements", relation: "similar_to", pattern: "count values, then rank by frequency" },
  { number: 451, title: "Sort Characters By Frequency", relation: "similar_to", pattern: "order symbols by how often they appear" },
  { number: 1481, title: "Least Number of Unique Integers after K Removals", relation: "variation_of", pattern: "remove the rarest values first instead" },
];

export const template = {
  category: "Greedy Selection",
  pattern: "Take the largest counts first",
  templateName: "take-the-largest-counts-first",
  title: "Reduce Array Size to The Half",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Target amount", text: "Change the stopping total, such as a third instead of half." },
    { name: "Which end", text: "Take the smallest counts first when the goal is to keep many distinct values." },
  ],
  patterns: [
    { name: "Counts then sort", text: "Reduce to a list of counts, then sort that list." },
    { name: "Exchange argument", text: "Swapping a smaller count for a larger one never needs more picks." },
  ],
};
