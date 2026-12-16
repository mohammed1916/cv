// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash map",
  pattern: "Letter to group lookup",
  templateName: "letter-to-group-lookup",
  title: "Keyboard Row",
  similarProblems: [
    { number: 953, title: "Verifying an Alien Dictionary", relation: 'similar_to', pattern: "letter to group lookup" },
    { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "letter to group lookup" },
  ],
  code: python,
  commonChanges: [
    { name: "Group definition", text: "Swap the row table for any grouping of letters." },
    { name: "Case handling", text: "Lower-case each letter before looking it up." },
  ],
  patterns: [
    { name: "Lookup table", text: "Precompute the row of each letter once." },
    { name: "All same group", text: "A word passes only if every letter maps to the same row." },
  ],
};
