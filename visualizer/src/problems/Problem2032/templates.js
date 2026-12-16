// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count in how many arrays each value appears.
import { python } from './algorithm';

const SIMILAR = [
  { number: 349, title: "Intersection of Two Arrays", relation: 'similar_to', pattern: "set intersection" },
  { number: 350, title: "Intersection of Two Arrays II", relation: 'similar_to', pattern: "counts of common values" },
];

export const template = {
  category: "Hashing sets",
  pattern: "Sets with counts",
  templateName: "set-membership-count",
  title: "Two out of three",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "All three", text: "Require all three." },
    { name: "More arrays", text: "Use a count." },
  ],
  patterns: [
    { name: "Set per array", text: "Dedupe each array." },
    { name: "Count presence", text: "Count sets." },
  ],
};
