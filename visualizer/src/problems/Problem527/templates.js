// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Grow prefix until unique",
  templateName: "grow-prefix-until-unique",
  title: "Word Abbreviation",
  similarProblems: [
    { number: 408, title: "Valid Word Abbreviation", relation: 'similar_to', pattern: "grow prefix until unique" },
    { number: 14, title: "Longest Common Prefix", relation: 'similar_to', pattern: "grow prefix until unique" },
  ],
  code: python,
  commonChanges: [
    { name: "Abbreviation form", text: "Change the format and the collision test follows." },
    { name: "Grouping", text: "Group words by length and last letter before comparing prefixes." },
  ],
  patterns: [
    { name: "Collision groups", text: "Only words with the same shape can collide." },
    { name: "Prefix growth", text: "Increase the prefix by one for all words still in conflict." },
  ],
};
