// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Simulation",
  pattern: "Round by round",
  templateName: "problem1103-round-by-round",
  title: "Distribute candies to people",
  similarProblems: [
    { number: 1431, title: "Kids With the Greatest Number of Candies", relation: 'similar_to', pattern: "simple allocation" },
    { number: 575, title: "Distribute Candies", relation: 'similar_to', pattern: "allocation of candies by a rule" },
  ],
  code: python,
  commonChanges: [
    { name: "Last gift", text: "The last person gets what remains." },
    { name: "Rounds", text: "Use math for large counts instead of a loop." },
  ],
  patterns: [
    { name: "Round robin", text: "Index modulo the number of people." },
    { name: "Growing gift", text: "Add one each turn." },
  ],
};
