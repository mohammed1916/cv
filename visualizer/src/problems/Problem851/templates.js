// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 207, title: "Course Schedule", relation: 'similar_to', pattern: "directed graph traversal" },
  { number: 210, title: "Course Schedule II", relation: 'similar_to', pattern: "visit nodes in dependency order" },
  { number: 802, title: "Find Eventual Safe States", relation: 'similar_to', pattern: "memoised search over graph nodes" },
];

export const template = {
  category: "Graph search",
  pattern: "Memoised search on a directed graph",
  templateName: "loud-and-rich",
  title: "Loud and Rich",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Edges point from the richer person to the poorer one; search the reverse." },
    { name: "Tie rule", text: "The quietest of the reachable people wins." },
  ],
  patterns: [
    { name: "Memoise", text: "Compute each person answer once and reuse it." },
    { name: "Self included", text: "The person starts as the best candidate for their own answer." },
  ],
};
