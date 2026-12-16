// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sort the blocks.
import { python } from './algorithm'

const SIMILAR = [
  { number: 22, title: "Generate Parentheses", relation: 'similar_to', pattern: "same sort the blocks idea" },
  { number: 856, title: "Score of Parentheses", relation: 'similar_to', pattern: "same sort the blocks idea" },
];

export const template = {
  category: "Recursion",
  pattern: "Sort the blocks",
  templateName: "balanced-block-sort",
  title: "Special Binary String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Block split", text: "Count up and down to find where a block closes." },
    { name: "Recursion", text: "Rearrange the interior before the outer sort." },
  ],
  patterns: [
    { name: "Parentheses view", text: "One means open and zero means close." },
    { name: "Sort descending", text: "Larger blocks first give a larger string." },
  ],
};
