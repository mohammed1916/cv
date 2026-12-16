// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: scope stack of counts.
import { python } from './algorithm'

const SIMILAR = [
  { number: 394, title: "Decode String", relation: 'similar_to', pattern: "same scope stack of counts idea" },
  { number: 224, title: "Basic Calculator", relation: 'similar_to', pattern: "same scope stack of counts idea" },
];

export const template = {
  category: "Stack",
  pattern: "Scope stack of counts",
  templateName: "nested-scope-stack",
  title: "Number of Atoms",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Output order", text: "Sort element names to print the result in a fixed order." },
    { name: "Multipliers", text: "Apply a group multiplier to every count in the group." },
  ],
  patterns: [
    { name: "Push on open", text: "Start a fresh map for each open parenthesis." },
    { name: "Merge on close", text: "Multiply the inner map and add it to the outer one." },
  ],
};
