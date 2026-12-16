// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Union Find",
  pattern: "Split cells into triangles",
  templateName: "problem959-split-cells-into-triangles",
  title: "Regions Cut By Slashes",
  similarProblems: [
    { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "count connected groups on a grid" },
    { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "union find groups" },
    { number: 130, title: "Surrounded Regions", relation: 'similar_to', pattern: "regions on a grid" },
  ],
  code: python,
  commonChanges: [
    { name: "Cell split", text: "Each cell gets four triangles; a slash joins two pairs and a blank cell joins all four." },
    { name: "Count", text: "Count the final groups after every union." },
  ],
  patterns: [
    { name: "Union neighbours", text: "Join triangles across cell edges with their neighbours." },
    { name: "Roots count regions", text: "The number of distinct roots is the answer." },
  ],
};
