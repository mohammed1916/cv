import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "General",
  pattern: "Mask then assign",
  templateName: "fill-missing-data",
  title: "Fill Missing Data",
  similarProblems: [
    { number: 2883, title: "Drop Missing Data", relation: "similar_to", pattern: "the same missing-value tools with drop instead of fill" },
    { number: 2886, title: "Change Data Type", relation: "similar_to", pattern: "pandas column cleaning" },
    { number: 2882, title: "Drop Duplicate Rows", relation: "similar_to", pattern: "another pandas table operation" },
  ],
  code: python,
  commonChanges: [
    { name: "Fill with a statistic", text: "Fill with the column mean or median rather than a constant." },
    { name: "Forward fill", text: "Use ffill to carry the previous value down when data is ordered in time." },
  ],
  patterns: [
    { name: "Mask then assign", text: "Build a mask of missing quantities and set those entries to zero." },
    { name: "One column only", text: "Call fillna on the quantity column so other columns keep their gaps." },
    { name: "Constant fill", text: "A constant of 0 is the whole rule here; no statistic is computed." },
  ],
};
