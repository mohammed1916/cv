// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Single pass with marks",
  templateName: "restore-finishing-order",
  title: "Restore Finishing Order",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Single pass with marks", text: "Walk the finishing order once and keep friends in the order they appear." },
  ],
};
