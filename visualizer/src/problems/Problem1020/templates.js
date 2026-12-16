// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Flood from the border",
  templateName: "problem1020-flood-from-the-border",
  title: "Number of Enclaves",
  similarProblems: [
    { number: 130, title: "Surrounded Regions", relation: 'similar_to', pattern: "mark border-connected regions" },
    { number: 1254, title: "Number of Closed Islands", relation: 'similar_to', pattern: "islands that avoid the border" },
    { number: 417, title: "Pacific Atlantic Water Flow", relation: 'similar_to', pattern: "spread from edges" },
  ],
  code: python,
  commonChanges: [
    { name: "Start cells", text: "Begin from the land cells on the border." },
    { name: "Count", text: "Count land cells never marked." },
  ],
  patterns: [
    { name: "Spread inward", text: "DFS or BFS marks every land cell reachable from the edge." },
    { name: "Count the rest", text: "The unmarked land is the answer." },
  ],
};
