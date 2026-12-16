// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Prefix and suffix counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 724, title: "Find Pivot Index", relation: 'similar_to', pattern: "prefix against suffix" },
  { number: 2270, title: "Number of Ways to Split Array", relation: 'similar_to', pattern: "a prefix and a suffix compared" },
  { number: 395, title: "Longest Substring with At Least K Repeating Characters", relation: 'similar_to', pattern: "letter counts in slices" },
];

export const template = {
  category: "Prefix and suffix",
  pattern: "Prefix and suffix counts",
  templateName: "prefix-suffix-distinct",
  title: "Number of Good Ways to Split a String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Letter count", text: "Compare a count of one letter instead of the distinct number." },
    { name: "Total", text: "Add the two counts and compare with a limit." },
  ],
  patterns: [
    { name: "Two arrays", text: "Store distinct counts from each side." },
    { name: "Compare at each split", text: "Check equality at every split point." },
  ],
};
