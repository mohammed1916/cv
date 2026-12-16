// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: "Mark each queried node once; a node's value is the parity of marks on itself and its ancestors, found in one top-down pass.",
  templateName: "number-of-nodes-with-value-one",
  title: "Number of Nodes With Value One",
  similarProblems: [
    { number: 1448, title: "Count Good Nodes in Binary Tree", relation: "similar_to", pattern: "state carried down from the root" },
    { number: 129, title: "Sum Root to Leaf Numbers", relation: "similar_to", pattern: "top-down accumulation" },
  ],
  code: python,
  commonChanges: [
    { name: "Flip subtree", text: "A query flips every node in its subtree, so a node is flipped by each queried ancestor." },
    { name: "Parity", text: "Only parity matters, so mark and count mod 2." },
  ],
  patterns: [
    { name: "Count queries", text: "Count how many times each node is queried." },
    { name: "Pass down parity", text: "Pass the parity from parent to child." },
  ],
};
