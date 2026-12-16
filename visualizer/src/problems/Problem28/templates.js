// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Sliding comparison",
  templateName: "find-substring-slide",
  title: "Find First Occurrence",
  similarProblems: [
    { number: 459, title: "Repeated Substring Pattern", relation: 'similar_to', pattern: "sliding comparison" },
    { number: 214, title: "Shortest Palindrome", relation: 'similar_to', pattern: "sliding comparison" },
    { number: 686, title: "Repeated String Match", relation: 'similar_to', pattern: "sliding comparison" },
  ],
  code: python,
  commonChanges: [
    { name: "Faster matching", text: "Use a prefix table so a mismatch never moves the text pointer backward." },
    { name: "Hashing", text: "Compare rolling hashes first and verify only on equal hashes." },
  ],
  patterns: [
    { name: "Try each start", text: "Check every start position that leaves enough room for the needle." },
    { name: "Early exit", text: "Stop at the first full match and return its start." },
  ],
};
