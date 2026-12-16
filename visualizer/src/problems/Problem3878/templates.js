import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Bit Manipulation",
  pattern: "Running OR over windows",
  templateName: "prefix-difference-count",
  title: "Count good subarrays",
  similarProblems: [
    { number: 898, title: "Bitwise ORs of Subarrays", relation: "similar_to", pattern: "OR over every subarray, the running value only grows" },
    { number: 2419, title: "Longest Subarray With Maximum Bitwise AND", relation: "similar_to", pattern: "bitwise reasoning about subarrays" },
    { number: 2401, title: "Longest Nice Subarray", relation: "similar_to", pattern: "window whose bit values must satisfy a rule" },
  ],
  code: python,
  commonChanges: [
    { name: "AND instead of OR", text: "Run an AND from each left end; the value only shrinks." },
    { name: "Faster scan", text: "Keep the set of distinct OR values ending at each position; there are at most about log(max) of them." },
    { name: "Exactly the maximum", text: "Require the OR to equal the window maximum instead of any element." },
  ],
  patterns: [
    { name: "Grow from each left", text: "The running OR from a start only gains bits as the right end moves." },
    { name: "Membership test", text: "A window counts when its OR equals some element inside that window." },
  ],
};
