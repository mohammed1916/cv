// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Counter map for next suffix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 929, title: "Unique Email Addresses", relation: 'similar_to', pattern: "a set of normalised names" },
  { number: 705, title: "Design HashSet", relation: 'similar_to', pattern: "set membership checks" },
];

export const template = {
  category: "Hash table",
  pattern: "Counter map for next suffix",
  templateName: "next-suffix-map",
  title: "Making File Names Unique",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different format", text: "Change how the suffix is written." },
    { name: "Case insensitive", text: "Lower case each name before the lookup." },
  ],
  patterns: [
    { name: "Name to counter", text: "Map each base name to its next number." },
    { name: "Check the result", text: "Confirm the new name is unused before taking it." },
  ],
};
