// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 375, title: "Guess Number Higher or Lower II", relation: 'similar_to', pattern: "search with a cost for wrong guesses" },
  { number: 374, title: "Guess Number Higher or Lower", relation: 'similar_to', pattern: "narrow candidates using feedback" },
  { number: 299, title: "Bulls and Cows", relation: 'similar_to', pattern: "compare a guess to a secret" },
];

export const template = {
  category: "Search",
  pattern: "Pick a guess that splits candidates",
  templateName: "guess-the-word",
  title: "Guess the Word",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Feedback", text: "The match count is the feedback signal." },
    { name: "Guess choice", text: "Pick a random word or the one that minimises the worst remaining set." },
  ],
  patterns: [
    { name: "Filter by feedback", text: "Keep only words with the same match count to the guess." },
    { name: "Minimax choice", text: "Choose the guess whose worst case is smallest." },
  ],
};
