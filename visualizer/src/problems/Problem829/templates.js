// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 441, title: "Arranging Coins", relation: 'similar_to', pattern: "sum of consecutive integers" },
  { number: 1103, title: "Distribute Candies to People", relation: 'similar_to', pattern: "consecutive increasing amounts" },
];

export const template = {
  category: "Math",
  pattern: "Arithmetic series check",
  templateName: "consecutive-numbers-sum",
  title: "Consecutive Numbers Sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Positive only", text: "Allowing zero or negative terms changes the count of ways." },
    { name: "Limit", text: "Use the triangular bound to stop the loop early." },
  ],
  patterns: [
    { name: "Triangular offset", text: "A run of length k starting at a has sum k*a + k(k-1)/2." },
    { name: "Divisibility", text: "Count k where n minus the offset divides evenly by k." },
  ],
};
