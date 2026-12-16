import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Reverse equal blocks",
  templateName: "problem3865-main",
  title: "Reverse K Subarrays",
  similarProblems: [
    { number: 344, title: "Reverse String", relation: "similar_to", pattern: "two pointers swap from both ends" },
    { number: 189, title: "Rotate Array", relation: "similar_to", pattern: "reverse parts of an array in place" },
    { number: 25, title: "Reverse Nodes in k-Group", relation: "similar_to", pattern: "reverse a group of fixed size at a time" },
  ],
  code: python,
  commonChanges: [
    { name: "Reverse the block order", text: "Reverse the order of blocks instead of reversing inside them." },
    { name: "Uneven last block", text: "If the length is not divisible by k, the last block is shorter; reverse it as well." },
    { name: "Block size given", text: "Take the block size directly instead of the block count." },
  ],
  patterns: [
    { name: "Block bounds", text: "Block b starts at b * size and ends at start + size - 1." },
    { name: "Swap inward", text: "Swap the ends and move both pointers until they meet." },
  ],
};
