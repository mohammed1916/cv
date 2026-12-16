// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// For each friendship, intersect the two neighbour sets.
import { python } from './algorithm';

const SIMILAR = [
  { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "friendship graph" },
  { number: 997, title: "Find the Town Judge", relation: 'similar_to', pattern: "degree counts on a directed graph" },
];

export const template = {
  category: "Graph neighbours",
  pattern: "Intersect neighbour sets per edge",
  templateName: "common-neighbours",
  title: "Friendships with many mutual friends",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other threshold", text: "Change the required number of shared friends." },
    { name: "Count triangles", text: "Count all common neighbours instead of filtering by a threshold." },
  ],
  patterns: [
    { name: "Adjacency sets", text: "Store neighbours in a set per user." },
    { name: "Per-edge check", text: "Each edge is judged by its endpoints." },
  ],
};
