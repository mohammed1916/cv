import { python as SOLUTION } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Greedy',
  pattern: 'Greedy distinct counts',
  templateName: 'approach-greedy-distinct-counts',
  title: 'Maximum Size of a Set After Removals',
  similarProblems: [
    { number: 575, title: "Distribute Candies", relation: "similar_to", pattern: "cap a choice by distinct values" },
    { number: 349, title: "Intersection of Two Arrays", relation: "similar_to", pattern: "values in both arrays" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Other size", text: "Change the halves to any removal rule." },
    { name: "More arrays", text: "Extend with distinct sets for each array." },
  ],
  patterns: [
    { name: "Unique counts", text: "Count values unique to each array and those in both." },
    { name: "Cap by half", text: "Each array can keep at most n / 2 elements." },
  ],
};
