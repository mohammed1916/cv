// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Test each pair or use prefix and suffix counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "partner lookup" },
  { number: 1408, title: "String Matching in an Array", relation: 'similar_to', pattern: "string checks" },
];

export const template = {
  category: "Hashing",
  pattern: "Prefix and suffix lookup",
  templateName: "prefix-suffix-count",
  title: "Pairs forming a target",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Unordered", text: "Count each pair once." },
    { name: "More parts", text: "Join three strings." },
  ],
  patterns: [
    { name: "Split target", text: "Each split gives a prefix and suffix." },
    { name: "Count map", text: "Count equal strings." },
  ],
};
