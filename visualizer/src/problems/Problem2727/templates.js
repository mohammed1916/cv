// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Object",
  pattern: "Check for keys",
  templateName: "is-object-empty",
  title: "Is Object Empty",
  similarProblems: [
    { number: 2705, title: 'Compact Object', relation: 'similar_to', pattern: 'inspect the entries of an object or array' },
    { number: 2822, title: 'Inversion of Object', relation: 'similar_to', pattern: 'iterate over the keys of an object' },
  ],
  code: python,
  commonChanges: [
    { name: 'Deep emptiness', text: 'Treat an object as empty if all its values are themselves empty, by recursing.' },
    { name: 'Arrays too', text: 'Count an empty array as empty by checking its length.' },
  ],
  patterns: [
    { name: "Check for keys", text: "Check whether the list of own keys is empty." },
  ],
};
