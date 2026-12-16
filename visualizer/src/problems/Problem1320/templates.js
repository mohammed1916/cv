// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "State is the other finger",
  templateName: "problem1320-state-is-the-other-finger",
  title: "Minimum Distance to Type a Word Using Two Fingers",
  similarProblems: [
    { number: 72, title: "Edit Distance", relation: 'similar_to', pattern: "dp over positions" },
    { number: 1143, title: "Longest Common Subsequence", relation: 'similar_to', pattern: "dp over pairs" },
  ],
  code: python,
  commonChanges: [
    { name: "Layout", text: "Map letters to grid coordinates and use Manhattan distance." },
    { name: "Free start", text: "A finger is free to start anywhere at no cost." },
  ],
  patterns: [
    { name: "State", text: "Position in the word and where the other finger rests." },
    { name: "Choose a finger", text: "Type with either finger and take the cheaper." },
  ],
};
