// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Counting",
  pattern: "Max frequency bound",
  templateName: "problem1121-max-frequency-bound",
  title: "Divide array into increasing sequences",
  similarProblems: [
    { number: 659, title: "Split Array into Consecutive Subsequences", relation: 'similar_to', pattern: "split into sequences" },
    { number: 1296, title: "Divide Array in Sets of K Consecutive Numbers", relation: 'similar_to', pattern: "group by a size k" },
  ],
  code: python,
  commonChanges: [
    { name: "k", text: "The needed length per sequence is k." },
    { name: "Sorted", text: "The input must be sorted for the simple test." },
  ],
  patterns: [
    { name: "Frequency test", text: "The largest frequency times k must fit." },
    { name: "Sorted array", text: "Equal values are adjacent." },
  ],
};
