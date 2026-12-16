// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "split an array into k parts" },
  { number: 1043, title: "Partition Array for Maximum Sum", relation: 'similar_to', pattern: "dp over the last group" },
  { number: 1335, title: "Minimum Difficulty of a Job Schedule", relation: 'similar_to', pattern: "partition with a cost for each group" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Partition with prefix sums",
  templateName: "largest-sum-of-averages",
  title: "Largest Sum of Averages",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Group score", text: "Average here; change to max or sum for other problems." },
    { name: "Number of groups", text: "Exactly k or at most k changes the starting row." },
  ],
  patterns: [
    { name: "Last group", text: "Fix where the last group begins and add the best of the rest." },
    { name: "Prefix sums", text: "Prefix sums give the sum of any group in constant time." },
  ],
};
