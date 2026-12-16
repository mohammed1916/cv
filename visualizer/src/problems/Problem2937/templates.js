import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "make-three-strings-equal",
  title: "Make Three Strings Equal",
  similarProblems: [
    { number: 14, title: "Longest Common Prefix", relation: "similar_to", pattern: "find the shared prefix of strings" },
    { number: 583, title: "Delete Operation for Two Strings", relation: "similar_to", pattern: "delete characters until strings match" },
  ],
  code: python,
  commonChanges: [
    { name: "More strings", text: "The same shared-prefix idea works for any number of strings." },
    { name: "Delete from the front", text: "If characters are deleted from the front, use a common suffix instead." },
  ],
  patterns: [
    { name: "Make Three Strings Equal", text: "Each operation deletes the last letter of one string. The strings can only meet on a shared prefix, so the cost follows from its length." },
    { name: "Shared prefix", text: "Only a common prefix can remain, so find the largest equal prefix of all three." },
    { name: "Cost", text: "The cost is total length minus three times the prefix length." },
  ],
};
