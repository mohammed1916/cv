// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL window or join",
  pattern: "First row per group",
  templateName: "first-row-per-group",
  title: "Game Play Analysis II",
  similarProblems: [
    { number: 511, title: "Game Play Analysis I", relation: 'similar_to', pattern: "first row per group" },
    { number: 550, title: "Game Play Analysis IV", relation: 'similar_to', pattern: "first row per group" },
  ],
  code: python,
  commonChanges: [
    { name: "Pick the last", text: "Use the latest date instead of the earliest." },
    { name: "Method", text: "A window function with row number gives the same result as a join." },
  ],
  patterns: [
    { name: "Rank within group", text: "Number rows per player by date and keep the first." },
    { name: "Join back", text: "Join the earliest date to the table to recover the device." },
  ],
};
