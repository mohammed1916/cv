// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Counts replace rotation.
import { python } from './algorithm';

const SIMILAR = [
  { number: 232, title: "Implement Queue using Stacks", relation: 'similar_to', pattern: "queue behaviour" },
  { number: 933, title: "Number of Recent Calls", relation: 'similar_to', pattern: "queue simulation" },
];

export const template = {
  category: "Queue",
  pattern: "Counts replace rotation",
  templateName: 'problem1700-main',
  title: "Number of Students Unable to Eat Lunch",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Simulation", text: "Rotate a deque instead of counting." },
    { name: "Stop test", text: "Stop when the top does not match any student." },
  ],
  patterns: [
    { name: "Count preferences", text: "Counts replace the rotation." },
    { name: "Stuck condition", text: "A top sandwich with no demand blocks the queue." },
  ],
};
