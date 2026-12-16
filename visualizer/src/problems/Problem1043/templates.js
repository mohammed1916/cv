// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "DP over prefixes",
  pattern: "Best last block",
  templateName: "problem1043-best-last-block",
  title: "Partition array for maximum sum",
  similarProblems: [
    { number: 1335, title: "Minimum Difficulty of a Job Schedule", relation: 'similar_to', pattern: "split an array into groups with a group cost" },
    { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "partition an array into contiguous parts" },
  ],
  code: python,
  commonChanges: [
    { name: "Block cost", text: "Replace the block maximum with another block summary, such as a sum or a range." },
    { name: "Block limit", text: "Change k to a different bound and the inner loop range follows." },
  ],
  patterns: [
    { name: "Prefix DP", text: "dp of i uses dp of earlier prefixes plus the cost of the last block." },
    { name: "Running maximum", text: "Extend the block backward and keep the maximum so each step is constant." },
  ],
};
