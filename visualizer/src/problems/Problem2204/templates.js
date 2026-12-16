// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 207, title: "Course Schedule", relation: 'similar_to', pattern: "remove nodes of degree zero in layers" },
  { number: 802, title: "Find Eventual Safe States", relation: 'similar_to', pattern: "peel nodes layer by layer" },
  { number: 310, title: "Minimum Height Trees", relation: 'similar_to', pattern: "trim leaves until a core remains" },
];

export const template = {
  category: "Graph",
  pattern: "Peel leaves, then BFS from the cycle",
  templateName: "distance-to-a-cycle-in-undirected-graph",
  title: "Distance to a Cycle in Undirected Graph",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Multiple sources", text: "Start the BFS from all cycle vertices at once." },
    { name: "Directed variant", text: "A directed version peels by in-degree instead of degree." },
  ],
  patterns: [
    { name: "Leaf peeling", text: "Repeatedly remove degree-one vertices; what remains is the cycle." },
    { name: "Distance by layers", text: "A vertex distance equals the number of steps back to the cycle." },
  ],
};
