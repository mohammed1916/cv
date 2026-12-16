// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Simulation",
  pattern: "Pair ends and nest",
  templateName: "pair-ends-and-nest",
  title: "Output Contest Matches",
  similarProblems: [
    { number: 1688, title: "Count of Matches in Tournament", relation: 'similar_to', pattern: "pair ends and nest" },
    { number: 779, title: "K-th Symbol in Grammar", relation: 'similar_to', pattern: "pair ends and nest" },
  ],
  code: python,
  commonChanges: [
    { name: "Pairing rule", text: "Change how teams pair each round." },
    { name: "Rounds", text: "There are log of n rounds." },
  ],
  patterns: [
    { name: "Pair first and last", text: "Join the i-th and the i-th from the end." },
    { name: "Halve each round", text: "Each round halves the team list." },
  ],
};
