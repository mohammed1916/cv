// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 877, title: "Stone Game", relation: "similar_to", pattern: "a game decided by a simple rule" },
  { number: 345, title: "Reverse Vowels of a String", relation: "similar_to", pattern: "scan for vowels" },
  { number: 1704, title: "Determine if String Halves Are Alike", relation: "similar_to", pattern: "vowel counting" },
];

export const template = {
  category: "String",
  pattern: "Parity of vowel count",
  templateName: "vowels-game-in-a-string",
  title: "Vowels Game in a String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Even or odd", text: "Alice wins only when at least one vowel exists; otherwise she cannot move." },
    { name: "Different letters", text: "Use another letter set in place of the vowels." },
    { name: "Who starts", text: "Change which player starts if the statement does; then check the first move again." },
  ],
  patterns: [
    { name: "Any vowel", text: "If a vowel exists Alice can win, so scan for the first vowel and stop." },
    { name: "No vowel", text: "Without a vowel she has no legal move and loses." },
  ],
};
