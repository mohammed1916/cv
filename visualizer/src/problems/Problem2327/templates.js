// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Sliding window of sharers",
  templateName: "number-of-people-aware-of-a-secret",
  title: "Number of People Aware of a Secret",
  similarProblems: [
    { number: 837, title: "New 21 Game", relation: "similar_to", pattern: "window of earlier states summed with a running total" },
    { number: 70, title: "Climbing Stairs", relation: "similar_to", pattern: "state depends on earlier days" },
  ],
  code: python,
  commonChanges: [
    { name: "Wider delay", text: "If sharing starts later or lasts longer, change the two window edges." },
    { name: "Mod", text: "Keep each running sum under the stated modulus after every subtraction." },
  ],
  patterns: [
    { name: "Window of sharers", text: "People who learned between day i minus forget and day i minus delay share today." },
    { name: "Final tally", text: "Add the people who learned within the last forget-minus-one days." },
  ],
};
