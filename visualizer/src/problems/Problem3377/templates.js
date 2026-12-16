import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "digit-operations-to-make-two-integers-equal",
  title: "Digit Operations to Make Two Integers Equal",
  similarProblems: [
    { number: 752, title: 'Open the Lock', relation: 'similar_to', pattern: 'each step changes one digit' },
    { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'shortest path over states that differ by one position' },
    { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra with non-uniform costs' },
  ],
  code: python,
  commonChanges: [
    { name: 'Unit cost', text: 'If every step costs 1, use BFS instead of Dijkstra.' },
    { name: 'Other forbidden set', text: 'Replace the prime test with any rule on visited numbers; only the neighbour check changes.' },
    { name: 'Width limit', text: 'Keep both numbers the same length, so no step adds or removes a digit.' },
  ],
  patterns: [{ name: "Digit Operations to Make Two Integers Equal", text: "Dijkstra over numbers where each step changes one digit by one, never lands on a prime, and the cost is the sum of every value visited." }],
};
