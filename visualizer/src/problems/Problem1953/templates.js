// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compare the largest project with the sum of the rest.
import { python } from './algorithm';

const SIMILAR = [
  { number: 621, title: "Task Scheduler", relation: 'similar_to', pattern: "spacing out repeated work" },
  { number: 767, title: "Reorganize String", relation: 'similar_to', pattern: "no two equal items adjacent" },
];

export const template = {
  category: "Greedy counting",
  pattern: "Largest versus the rest",
  templateName: "largest-versus-rest",
  title: "Maximum weeks without repeating",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cooldown", text: "Add a longer gap between repeats and the largest-item formula changes." },
    { name: "Return a schedule", text: "Build the actual order with a max heap." },
  ],
  patterns: [
    { name: "Largest decides", text: "Only the biggest project can force a loss." },
    { name: "Sum and cap", text: "Total work is the sum, capped by twice the rest plus one." },
  ],
};
