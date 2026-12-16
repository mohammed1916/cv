import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Greedy placement of squares",
  templateName: "common-value-target",
  title: "Minimum operations to make all grid elements equal",
  similarProblems: [
    { number: 995, title: "Minimum Number of K Consecutive Bit Flips", relation: "similar_to", pattern: "greedy left-to-right placement of fixed-size windows" },
    { number: 462, title: "Minimum Moves to Equal Array Elements II", relation: "similar_to", pattern: "raise elements to one common target" },
    { number: 1031, title: "Maximum Sum of Two Non-Overlapping Subarrays", relation: "similar_to", pattern: "fixed-size windows over an array" },
  ],
  code: python,
  commonChanges: [
    { name: "Windows cannot overlap", text: "If squares cannot overlap, the check becomes a tiling test." },
    { name: "Unequal increments", text: "Allow increments by different amounts and the greedy uses the remaining need." },
    { name: "Fix the target", text: "If the target is given, try only that value." },
  ],
  patterns: [
    { name: "First cell forces a square", text: "The first cell that still needs height forces a square starting there." },
    { name: "Impossible cases", text: "A cell above the target, or too close to the edge for a square, makes the target infeasible." },
  ],
};
