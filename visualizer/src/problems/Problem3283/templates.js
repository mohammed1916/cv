// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 464, title: "Can I Win", relation: "similar_to", pattern: "bitmask game with two players" },
  { number: 1197, title: "Minimum Knight Moves", relation: "similar_to", pattern: "knight distances on a board" },
  { number: 847, title: "Shortest Path Visiting All Nodes", relation: "similar_to", pattern: "bitmask over visited targets" },
];

export const template = {
  category: 'Array',
  pattern: 'Bitmask minimax over captured pawns',
  templateName: 'problem3283-main',
  title: "Maximum Number of Moves to Kill All Pawns",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Players", text: "Alice maximises and Bob minimises; flip who moves first if the statement changes it." },
    { name: "Piece", text: "Use another piece by changing the offsets of the distance search." },
    { name: "Board size", text: "A larger board only changes the distance search." },
  ],
  patterns: [
    { name: "Distance table", text: "Compute knight distances from the start and every pawn with breadth-first search." },
    { name: "Mask and last", text: "State is the set of captured pawns plus the last position." },
    { name: "Minimax", text: "Alice takes the largest value and Bob the smallest at each turn." },
  ],
};
