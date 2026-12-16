import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Simulation",
  pattern: "Walk events with a stop condition",
  templateName: "score-validator",
  title: "Score Validator",
  similarProblems: [
    { number: 682, title: "Baseball Game", relation: "similar_to", pattern: "process a list of tokens that change a score" },
    { number: 657, title: "Robot Return to Origin", relation: "similar_to", pattern: "simulate a sequence of events" },
  ],
  code: python,
  commonChanges: [
    { name: "Different tokens", text: "Add or remove token types and their score changes." },
    { name: "Overs limit", text: "Stop after a number of legal balls as well as ten wickets." },
    { name: "Extras do not count as balls", text: "Track legal balls separately from the score." },
  ],
  patterns: [
    { name: "One pass", text: "Each token either adds to the score or adds a wicket." },
    { name: "Early stop", text: "Stop at the tenth wicket and ignore later tokens." },
  ],
};
