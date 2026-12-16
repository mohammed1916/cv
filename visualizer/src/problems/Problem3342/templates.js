// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 3341, title: "Find Minimum Time to Reach Last Room I", relation: "similar_to", pattern: "same grid with a fixed step cost" },
  { number: 778, title: "Swim in Rising Water", relation: "similar_to", pattern: "shortest path with waiting times" },
  { number: 743, title: "Network Delay Time", relation: "similar_to", pattern: "Dijkstra with a priority queue" },
];

export const template = {
  category: 'Greedy',
  pattern: 'Dijkstra with two move states',
  templateName: 'approach-dijkstra-with-two-move-states',
  title: 'Find Minimum Time to Reach Last Room II',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Move cost", text: "The step cost alternates between two values, so the state includes whose turn it is." },
    { name: "Waiting", text: "A cell cannot be entered before its opening time, so wait until then." },
    { name: "Fixed cost", text: "Use one step cost to get the first version." },
  ],
  patterns: [
    { name: "Heap by time", text: "Always expand the cell with the smallest arrival time." },
    { name: "Two move states", text: "The state is the cell plus the parity of steps taken." },
  ],
};
