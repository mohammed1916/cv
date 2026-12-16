// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Try each start, then match down.
import { python } from './algorithm';

const SIMILAR = [
  { number: 572, title: "Subtree of Another Tree", relation: "similar_to", pattern: "try each node as a possible match root" },
  { number: 100, title: "Same Tree", relation: "similar_to", pattern: "compare two structures node by node" },
  { number: 437, title: "Path Sum III", relation: "similar_to", pattern: "paths that begin at any node" },
];

export const template = {
  category: "Tree Path Matching",
  pattern: "Try each start, then match down",
  templateName: "try-each-start-then-match-down",
  title: "Linked List in Binary Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Match shape", text: "Match a full subtree instead of a path." },
    { name: "Direction", text: "Allow paths that go up as well as down." },
  ],
  patterns: [
    { name: "Two nested searches", text: "One search picks the start, the other matches." },
    { name: "Fail fast", text: "A mismatch ends the current try." },
  ],
};
