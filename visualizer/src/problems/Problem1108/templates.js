// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Replace characters",
  templateName: "problem1108-replace-characters",
  title: "Defanging an IP address",
  similarProblems: [
    { number: 344, title: "Reverse String", relation: 'similar_to', pattern: "scan and rewrite" },
    { number: 1021, title: "Remove Outermost Parentheses", relation: 'similar_to', pattern: "single pass string edit" },
  ],
  code: python,
  commonChanges: [
    { name: "Replacement", text: "Change the replacement text." },
    { name: "Which character", text: "Change which character is replaced." },
  ],
  patterns: [
    { name: "Single pass", text: "Copy and replace as you go." },
    { name: "Built-in replace", text: "Use the language replace function." },
  ],
};
