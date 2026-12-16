// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Streak counter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "a streak of a property" },
  { number: 1295, title: "Find Numbers with Even Number of Digits", relation: 'similar_to', pattern: "a per-item test" },
];

export const template = {
  category: "Array",
  pattern: "Streak counter",
  templateName: "streak-counter",
  title: "Three Consecutive Odds",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Longer streak", text: "Change the target from three to k." },
    { name: "Count windows", text: "Count the windows of three instead." },
  ],
  patterns: [
    { name: "Streak reset", text: "An even value resets the count." },
    { name: "Early exit", text: "Stop as soon as the streak reaches three." },
  ],
};
