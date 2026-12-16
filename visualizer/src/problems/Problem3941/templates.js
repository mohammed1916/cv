import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "String",
  pattern: "Score distinct characters by class",
  templateName: "password-strength",
  title: "Password Strength",
  similarProblems: [
    { number: 1832, title: "Check if the Sentence Is Pangram", relation: "similar_to", pattern: "track which characters have appeared in a set" },
    { number: 2351, title: "First Letter to Appear Twice", relation: "similar_to", pattern: "seen-set scan over a string" },
  ],
  code: python,
  commonChanges: [
    { name: "Count repeats", text: "Drop the seen set so repeated characters also score." },
    { name: "Different class scores", text: "Change the point values per class." },
    { name: "Symbol list", text: "Restrict symbols to a listed set and give other characters no score." },
  ],
  patterns: [
    { name: "Seen set", text: "A set records distinct characters so repeats add nothing." },
    { name: "Class by test", text: "Lowercase, uppercase, digit and other are tested in turn." },
  ],
};
