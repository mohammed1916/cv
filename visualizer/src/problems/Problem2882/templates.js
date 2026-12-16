import { python as SOLUTION } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'General',
  pattern: 'Keep first occurrence',
  templateName: 'approach-keep-first-occurrence',
  title: 'Drop Duplicate Rows',
  similarProblems: [
    { number: 2883, title: "Drop Missing Data", relation: "similar_to", pattern: "remove unwanted rows from a DataFrame" },
    { number: 2881, title: "Create a New Column", relation: "similar_to", pattern: "another pandas column or row operation" },
    { number: 196, title: "Delete Duplicate Emails", relation: "similar_to", pattern: "keep one row per duplicated key" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Keep last", text: "Pass keep=\"last\" to retain the newest duplicate instead of the first." },
    { name: "Subset of columns", text: "Use subset to define a duplicate by chosen columns, not the whole row." },
  ],
  patterns: [
    { name: "First kept", text: "By default the first row for each key is kept and later ones are dropped." },
    { name: "Key column", text: "Name the email column in subset; whole-row duplicates would miss rows that differ elsewhere." },
  ],
};
