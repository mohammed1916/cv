import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "SQL",
  pattern: "Gaps and islands on dates",
  templateName: "group-pattern-check",
  title: "Find users with persistent behavior patterns",
  similarProblems: [
    { number: 180, title: "Consecutive Numbers", relation: "similar_to", pattern: "find runs of consecutive equal values" },
    { number: 601, title: "Human Traffic of Stadium", relation: "similar_to", pattern: "runs of at least three consecutive qualifying rows" },
  ],
  code: python,
  commonChanges: [
    { name: "Run length", text: "Change the minimum run from five days to another length." },
    { name: "Gaps allowed", text: "Let a gap of one day join runs by comparing the date difference to a small bound." },
    { name: "Tie-breaks", text: "Change the ranking keys if ties between users should be broken another way." },
  ],
  patterns: [
    { name: "Date minus row number", text: "Within each user and action, date minus the row number is constant across a run of consecutive days." },
    { name: "One action per day", text: "Keep only days where the user did a single kind of action before forming runs." },
  ],
};
