import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'General',
  pattern: 'Boolean mask filter',
  templateName: 'problem2883-main',
  title: 'Drop Missing Data',
  similarProblems: [
    { number: 2882, title: "Drop Duplicate Rows", relation: "similar_to", pattern: "filter out unwanted rows in pandas" },
    { number: 2887, title: "Fill Missing Data", relation: "similar_to", pattern: "the same missing-value tools with fill instead of drop" },
    { number: 2886, title: "Change Data Type", relation: "similar_to", pattern: "column-level pandas cleaning" },
  ],
  code: python,
  commonChanges: [
    { name: "Drop on any column", text: "Use dropna(subset=[...]) to look at several columns and choose how=\"any\" or \"all\"." },
    { name: "Fill instead", text: "Replace dropna with fillna when rows must be kept." },
  ],
  patterns: [
    { name: "Boolean mask filter", text: "Build a mask of present names and keep the rows where it is true." },
    { name: "Subset check", text: "Only the name column decides whether a row stays; missing ages are ignored." },
    { name: "Null markers", text: "None and NaN both count as missing, so one call handles both." },
  ],
};
