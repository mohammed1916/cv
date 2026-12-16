// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "jump-game-viii",
  title: "Jump Game VIII",
  similarProblems: [
    { number: 1696, title: "Jump Game VI", relation: "similar_to", pattern: "best earlier state found with a monotonic structure" },
    { number: 975, title: "Odd Even Jump", relation: "similar_to", pattern: "next greater or smaller index with a monotonic stack" },
    { number: 1340, title: "Jump Game V", relation: "similar_to", pattern: "legal jumps bounded by neighbouring heights" },
  ],
  code: python,
  commonChanges: [
    { name: "Cost sign", text: "Use a maximum instead of a minimum if each jump earns a reward." },
    { name: "Single stack", text: "If only one direction of jump is allowed, one stack is enough." },
  ],
  patterns: [
    { name: "Two stacks", text: "Keep one stack for non-decreasing sources and one for decreasing sources." },
    { name: "Cheapest source", text: "Each index takes the cheaper of the two legal sources plus its own jump cost." },
  ],
};
