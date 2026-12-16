// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Retrograde game search",
  templateName: "problem913-retrograde-game-search",
  title: "Cat and Mouse",
  similarProblems: [
    { number: 207, title: "Course Schedule", relation: 'similar_to', pattern: "peel nodes from the terminal end with a queue" },
    { number: 210, title: "Course Schedule II", relation: 'similar_to', pattern: "process nodes as their dependencies resolve" },
  ],
  code: python,
  commonChanges: [
    { name: "Terminal states", text: "Seed the queue with the positions whose outcome is already known." },
    { name: "Degree count", text: "A state is a forced loss only after every move from it leads to a known win for the opponent." },
  ],
  patterns: [
    { name: "Work backwards", text: "Start from decided states and push results to their predecessors." },
    { name: "Undecided means draw", text: "States never reached by the propagation stay undecided." },
  ],
};
