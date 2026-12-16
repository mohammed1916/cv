// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 616, title: "Add Bold Tag in String", relation: 'similar_to', pattern: "apply several edits to a string" },
  { number: 2109, title: "Adding Spaces to a String", relation: 'similar_to', pattern: "insert at given indices" },
];

export const template = {
  category: "String",
  pattern: "Right-to-left edits",
  templateName: "find-and-replace-in-string",
  title: "Find And Replace in String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Apply order", text: "Applying from the right keeps earlier indices valid." },
    { name: "Match check", text: "Check each replacement against the original, not the edited text." },
  ],
  patterns: [
    { name: "Sort by index", text: "Sort replacements by index before applying." },
    { name: "Build the result", text: "Use pieces of the original and replacement text." },
  ],
};
