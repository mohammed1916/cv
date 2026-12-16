// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: value to index map.
import { python } from './algorithm'

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "same value to index map idea" },
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "same value to index map idea" },
];

export const template = {
  category: "Hashing",
  pattern: "Value to index map",
  templateName: "value-index-map",
  title: "Find Anagram Mappings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Duplicates", text: "Keep a list of indices per value." },
    { name: "Uniqueness", text: "With distinct values a plain map is enough." },
  ],
  patterns: [
    { name: "Index map", text: "Build once and answer in linear time." },
    { name: "Lookup per value", text: "Each element finds a partner in constant time." },
  ],
};
