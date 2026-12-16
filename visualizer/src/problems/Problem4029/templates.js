import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.

export const template = {
  category: "Bit Manipulation",
  pattern: "Bit Manipulation approach",
  templateName: "elevator-requests-iv",
  title: "Elevator Requests IV",
  similarProblems: [
    { number: 847, title: "Shortest Path Visiting All Nodes", relation: "similar_to", pattern: "state is a set of visited items plus the last one" },
    { number: 943, title: "Find the Shortest Superstring", relation: "similar_to", pattern: "order a set of items with a bitmask table over subset and last item" },
  ],
  code: python,
  commonChanges: [
    { name: "Waiting allowed", text: "The time is max(arrival, request time), so waiting is allowed. Remove the max if requests must be served at once." },
    { name: "Order fixed", text: "If requests must be served in a fixed order, no subset table is needed; a single pass is enough." },
    { name: "Return to start", text: "To end back at the start, add the return distance when taking the final minimum." },
  ],
  patterns: [
    { name: "Subset and last", text: "best[mask][last] is the earliest finish after serving the set mask and ending at last." },
    { name: "Extend by one", text: "Try each unserved request next, moving from the last floor to its floor." },
    { name: "Small request count", text: "The table has 2^m rows, so this only suits a small number of requests." },
  ],
};
