// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Enumerate first child",
  templateName: "distribute-candies-among-children-iii",
  title: "Distribute Candies Among Children III",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Enumerate first child", text: "Loop over the first child's share and count the valid range for the other two in closed form." },
  ],
};
