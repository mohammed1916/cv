// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Group scan",
  templateName: "assign-elements-to-groups-with-constraints",
  title: "Assign Elements to Groups with Constraints",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Group scan", text: "Scan the groups and elements, checking divisibility with the group sizes." },
  ],
};
