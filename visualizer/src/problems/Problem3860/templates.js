import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Hash Table",
  pattern: "Normalise then count distinct",
  templateName: "normalise-group-key",
  title: "Unique email groups",
  similarProblems: [
    { number: 929, title: "Unique Email Addresses", relation: "similar_to", pattern: "strip dots and plus tags in the local part" },
    { number: 721, title: "Accounts Merge", relation: "similar_to", pattern: "group email addresses" },
    { number: 49, title: "Group Anagrams", relation: "similar_to", pattern: "group items by a canonical key" },
  ],
  code: python,
  commonChanges: [
    { name: "Dots in the domain", text: "Leave dots in the domain alone; only the local part drops them." },
    { name: "Group lists", text: "Store the original emails under each key to output the groups." },
    { name: "Case rule", text: "Skip the lowercase step if case matters in the statement." },
  ],
  patterns: [
    { name: "Canonical form", text: "Reduce every address to one normal form, then a set counts the groups." },
    { name: "Split on the at sign", text: "Local and domain parts follow different rules." },
  ],
};
