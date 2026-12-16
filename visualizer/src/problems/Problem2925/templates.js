import { meta } from './meta';
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 337, title: "House Robber III", relation: "similar_to", pattern: "tree DP choosing nodes without a parent-child clash" },
    { number: 2246, title: "Longest Path With Different Adjacent Characters", relation: "similar_to", pattern: "bottom-up DP combining child results" },
  ],
  code: python,
  commonChanges: [
    { name: "Different rule", text: "If every path needs at least two kept nodes, change what counts as covered." },
    { name: "Maximize taken", text: "Compute the cost to keep per subtree, then subtract from the total." },
  ],
  patterns: [
    { name: "Bottom-up cost", text: "For each node, either keep it zeroed or keep all children valid; take the better." },
    { name: "Leaf rule", text: "A leaf must keep its value on every path, so its own value is the minimum kept." },
  ],
};
