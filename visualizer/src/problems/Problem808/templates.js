// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 837, title: "New 21 Game", relation: 'similar_to', pattern: "probability over random draws" },
  { number: 688, title: "Knight Probability in Chessboard", relation: 'similar_to', pattern: "probability that sums over moves" },
  { number: 576, title: "Out of Boundary Paths", relation: 'similar_to', pattern: "memoised counting over moves" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Memoised probability",
  templateName: "soup-servings",
  title: "Soup Servings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Unit size", text: "Divide by 25 to shrink the state space." },
    { name: "Large n", text: "Return close to 1 above a cutoff because the answer converges." },
  ],
  patterns: [
    { name: "Memoise on state", text: "The state is the remaining amounts, so each pair is computed once." },
    { name: "Average outcomes", text: "Each serving choice has equal chance, so average the results." },
  ],
};
