// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Build candidates and test each against the repeated string.
import { python } from './algorithm';

const SIMILAR = [
  { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "subsequence test" },
  { number: 78, title: "Subsets", relation: 'similar_to', pattern: "enumerates subsets" },
];

export const template = {
  category: "Backtracking",
  pattern: "Candidate subsequences",
  templateName: "repeat-subsequence-search",
  title: "Longest repeated subsequence",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More repeats", text: "Raise k." },
    { name: "Shortest", text: "Search shortest first." },
  ],
  patterns: [
    { name: "Frequency filter", text: "Keep letters that appear enough." },
    { name: "Greedy test", text: "Match left to right." },
  ],
};
