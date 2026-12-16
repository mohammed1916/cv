import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Dynamic Programming",
  pattern: "Split DP by size",
  templateName: "fixed-split-cost",
  title: "Minimum cost to split into ones",
  similarProblems: [
    { number: 343, title: "Integer Break", relation: "similar_to", pattern: "best value for a size built from two smaller parts" },
    { number: 1130, title: "Minimum Cost Tree From Leaf Values", relation: "similar_to", pattern: "cost of combining two parts, minimised over splits" },
    { number: 312, title: "Burst Balloons", relation: "similar_to", pattern: "interval DP trying every split point" },
  ],
  code: python,
  commonChanges: [
    { name: "Different join cost", text: "Replace a * (x - a) by the statement cost for joining two parts." },
    { name: "Closed form", text: "For a product join cost, every split ends at the same total, so the answer is n(n-1)/2." },
    { name: "Limit part size", text: "Restrict a to a range to model a limit on part sizes." },
  ],
  patterns: [
    { name: "Build up from small sizes", text: "best[x] uses best for smaller sizes, so fill sizes in increasing order." },
    { name: "Size one is free", text: "A part of size one needs no more splits, so best[1] = 0." },
  ],
};
