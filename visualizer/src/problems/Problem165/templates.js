// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 179, title: "Largest Number", relation: "similar_to", pattern: "compare strings by a custom order" },
  { number: 8, title: "String to Integer (atoi)", relation: "similar_to", pattern: "parse numbers from text" },
  { number: 415, title: "Add Strings", relation: "similar_to", pattern: "process two numbers digit by digit" },
];

export const template = {
  category: "String processing",
  pattern: "Parse and compare revisions",
  templateName: "version-compare",
  title: "Compare Version Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pointer scan", text: "Parse digits with two pointers to avoid splitting." },
    { name: "Return form", text: "Return minus one, zero or one as needed." },
  ],
  patterns: [
    { name: "Pad with zero", text: "A missing revision counts as zero." },
    { name: "Split on dots", text: "Split each string and compare integers, not text." },
  ],
};
