// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Longest chain along a lower-first order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1306, title: "Jump Game III", relation: "similar_to", pattern: "jumps along an array with a visited check" },
  { number: 1696, title: "Jump Game VI", relation: "similar_to", pattern: "best score from a bounded window of jumps" },
  { number: 403, title: "Frog Jump", relation: "similar_to", pattern: "reachability that depends on the previous jump" },
];

export const template = {
  category: "Memoized DP",
  pattern: "Longest chain along a lower-first order",
  templateName: "longest-chain-along-a-lower-first-order",
  title: "Jump Game V",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Range d", text: "Change how far each jump may reach while keeping the blocking rule." },
    { name: "Start choice", text: "Return a single start or the best over all starts." },
  ],
  patterns: [
    { name: "Process by height", text: "Handling lower values first means each state sees finished answers." },
    { name: "Stop at a blocker", text: "A taller or equal value ends the scan in that direction." },
  ],
};
