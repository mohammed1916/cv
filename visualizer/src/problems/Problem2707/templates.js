// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "DP over prefixes",
  templateName: "extra-characters-in-a-string",
  title: "Extra Characters in a String",
  similarProblems: [
    { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'prefix DP asking which earlier prefix plus a word reaches here' },
    { number: 91, title: 'Decode Ways', relation: 'similar_to', pattern: 'extend each prefix from shorter prefixes' },
  ],
  code: python,
  commonChanges: [
    { name: 'Faster word lookup', text: 'Store the dictionary in a trie so only real word endings are tested for each start.' },
    { name: 'Return the pieces', text: 'Keep a parent pointer for each prefix to list which words were used.' },
  ],
  patterns: [
    { name: "DP over prefixes", text: "Track the fewest extra characters for each prefix, and extend it with a dictionary word or a skipped character." },
  ],
};
