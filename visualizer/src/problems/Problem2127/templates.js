// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Cycles and chains of a functional graph",
  templateName: "maximum-employees-to-be-invited-to-a-meeting",
  title: "Maximum Employees to Be Invited to a Meeting",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Cycles and chains of a functional graph", text: "A cycle of length two combines with the longest chains into its two members; a longer cycle can seat only itself plus its own chains." },
  ],
};
