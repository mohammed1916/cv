// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Running best with tie break.
import { python } from './algorithm';

const SIMILAR = [
  { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "single pass keeping the best" },
  { number: 1732, title: "Find the Highest Altitude", relation: 'similar_to', pattern: "single pass running maximum" },
];

export const template = {
  category: "Array",
  pattern: "Running best with tie break",
  templateName: 'problem1629-main',
  title: "Slowest Key",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Tie rule", text: "Swap the comparison to prefer the smaller letter." },
    { name: "Duration source", text: "Derive the value from consecutive differences instead of reading it directly." },
  ],
  patterns: [
    { name: "Adjacent difference", text: "Each value comes from the current and previous entries." },
    { name: "Best with tie break", text: "Compare the measure first, then the secondary key." },
  ],
};
