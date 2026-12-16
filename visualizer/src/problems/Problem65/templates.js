// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "State machine",
  templateName: "number-state-machine",
  title: "Valid Number",
  similarProblems: [
    { number: 8, title: "String to Integer (atoi)", relation: 'similar_to', pattern: "state machine" },
    { number: 468, title: "Validate IP Address", relation: 'similar_to', pattern: "state machine" },
    { number: 20, title: "Valid Parentheses", relation: 'similar_to', pattern: "state machine" },
  ],
  code: python,
  commonChanges: [
    { name: "Allowed forms", text: "Add or remove states to change which number forms are valid." },
    { name: "Trim", text: "Strip spaces before running the state machine if they are allowed." },
  ],
  patterns: [
    { name: "Explicit states", text: "Each state lists the characters that may follow it." },
    { name: "Accepting states", text: "Only some end states count as a valid number." },
  ],
};
