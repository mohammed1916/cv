// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Greedy line packing",
  templateName: "justify-greedy-lines",
  title: "Text Justification",
  similarProblems: [
    { number: 1592, title: "Rearrange Spaces Between Words", relation: 'similar_to', pattern: "greedy line packing" },
    { number: 2138, title: "Divide a String Into Groups of Size k", relation: 'similar_to', pattern: "greedy line packing" },
  ],
  code: python,
  commonChanges: [
    { name: "Alignment", text: "Pad only on the right for left alignment or only on the left for right alignment." },
    { name: "Minimum gaps", text: "Use at least one space between words and spread the extra evenly." },
  ],
  patterns: [
    { name: "Greedy fit", text: "Add words until one more would overflow the line." },
    { name: "Gap split", text: "Share spaces among gaps, with the extra going to the leftmost gaps." },
  ],
};
