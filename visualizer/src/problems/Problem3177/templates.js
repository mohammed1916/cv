// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "best subsequence ending at each value" },
  { number: 2370, title: "Longest Ideal Subsequence", relation: "similar_to", pattern: "best length stored per last value" },
  { number: 3176, title: "Find the Maximum Length of a Good Subsequence I", relation: "similar_to", pattern: "same rule with small limits" },
];

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "find-the-maximum-length-of-a-good-subsequence-ii",
  title: "Find the Maximum Length of a Good Subsequence II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Budget", text: "Change k to the number of allowed changes in the statement." },
    { name: "Good rule", text: "Change the neighbour test to the rule in the statement." },
    { name: "Smaller input", text: "For small limits a direct table over all earlier items is enough." },
  ],
  patterns: [
    { name: "Table by budget", text: "Keep the best chain per value and per number of changes used." },
    { name: "Best of each budget", text: "A running best per budget lets a different value join in constant time." },
    { name: "Final answer", text: "Take the largest stored length over every value and budget." },
  ],
};
