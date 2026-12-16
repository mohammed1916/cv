import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Endpoints decide the survivor",
  templateName: "survivor-scan",
  title: "Final element after subarray deletions",
  similarProblems: [
    { number: 877, title: "Stone Game", relation: "similar_to", pattern: "two players take from the ends, and the ends matter" },
    { number: 486, title: "Predict the Winner", relation: "similar_to", pattern: "turn-based choices on the ends of an array" },
  ],
  code: python,
  commonChanges: [
    { name: "Fixed player order", text: "If a player must act first on a given end, split the answer by who moves first." },
    { name: "Minimise instead", text: "Return the smaller end if the last survivor should be as small as possible." },
    { name: "Keep a middle element", text: "If deletions cannot touch the ends, the survivor would be an inner value and the rule changes." },
  ],
  patterns: [
    { name: "Only the ends can stay", text: "A kept value must be at one end, so the answer is the larger of the first and the last." },
    { name: "Edge case", text: "A one-element array is returned as is." },
  ],
};
