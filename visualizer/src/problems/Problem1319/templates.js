// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Union Find",
  pattern: "Components and spare cables",
  templateName: "problem1319-components-and-spare-cables",
  title: "Number of Operations to Make Network Connected",
  similarProblems: [
    { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "count components" },
    { number: 684, title: "Redundant Connection", relation: 'similar_to', pattern: "find extra edges" },
    { number: 323, title: "Number of Connected Components in an Undirected Graph", relation: 'similar_to', pattern: "components with union find" },
  ],
  code: python,
  commonChanges: [
    { name: "Not enough", text: "Fewer than n - 1 cables means -1." },
    { name: "Answer", text: "Otherwise the answer is the number of components minus 1." },
  ],
  patterns: [
    { name: "Count components", text: "Union the endpoints of every cable." },
    { name: "Spare cables", text: "An edge between already-joined nodes is a spare." },
  ],
};
