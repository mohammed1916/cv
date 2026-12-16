import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Union Find",
  pattern: "Join x and y labels",
  templateName: "union-find-components",
  title: "Maximum points activated with one addition",
  similarProblems: [
    { number: 947, title: "Most Stones Removed with Same Row or Column", relation: "similar_to", pattern: "union rows and columns of points" },
    { number: 547, title: "Number of Provinces", relation: "similar_to", pattern: "component sizes with union-find" },
    { number: 200, title: "Number of Islands", relation: "similar_to", pattern: "count and size connected groups" },
  ],
  code: python,
  commonChanges: [
    { name: "No addition", text: "Drop the extra point and the answer is the largest component." },
    { name: "Several additions", text: "Take the best m components plus the new points." },
    { name: "Component size by points", text: "Count points per root instead of distinct labels." },
  ],
  patterns: [
    { name: "Labels as nodes", text: "Each x value and each y value is a node and each point unions the two." },
    { name: "Best two plus one", text: "A new point can join the two largest components, so add their sizes plus one." },
  ],
};
