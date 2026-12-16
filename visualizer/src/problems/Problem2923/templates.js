import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Array',
  pattern: 'Row win count',
  templateName: 'problem2923-main',
  title: 'Find Champion I',
  similarProblems: [
    { number: 997, title: "Find the Town Judge", relation: "similar_to", pattern: "find the one node with a unique relation to all others" },
    { number: 2924, title: "Find Champion II", relation: "variation_of", pattern: "a graph version of the same question" },
    { number: 277, title: "Find the Celebrity", relation: "similar_to", pattern: "one candidate who relates to everyone" },
  ],
  code: python,
  commonChanges: [
    { name: "Graph input", text: "If the data is a list of beats edges, count in-degrees instead of reading matrix rows." },
    { name: "No champion", text: "If several teams could qualify, return the one with no incoming edge or flag a tie." },
  ],
  patterns: [
    { name: "Row win count", text: "Count the wins in each row and stop at the row whose count is n - 1." },
    { name: "Row of wins", text: "The champion row has a 1 against every other team." },
    { name: "Candidate elimination", text: "Keep one candidate and replace it when it loses to another team." },
  ],
};
