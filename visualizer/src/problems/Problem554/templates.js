// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash map and prefix sums",
  pattern: "Edge frequency",
  templateName: "edge-frequency",
  title: "Brick Wall",
  similarProblems: [
    { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "edge frequency" },
    { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "edge frequency" },
  ],
  code: python,
  commonChanges: [
    { name: "Edge rule", text: "Include or exclude the outer edge by changing the loop." },
    { name: "Answer", text: "Rows minus the best edge count." },
  ],
  patterns: [
    { name: "Prefix per row", text: "Running widths mark where edges fall." },
    { name: "Count positions", text: "The most shared edge cuts the fewest bricks." },
  ],
};
