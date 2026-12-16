// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Dummy head relinking",
  templateName: "swap-pairs-dummy",
  title: "Swap Nodes in Pairs",
  similarProblems: [
    { number: 25, title: "Reverse Nodes in k-Group", relation: 'similar_to', pattern: "dummy head relinking" },
    { number: 206, title: "Reverse Linked List", relation: 'similar_to', pattern: "dummy head relinking" },
    { number: 92, title: "Reverse Linked List II", relation: 'similar_to', pattern: "dummy head relinking" },
  ],
  code: python,
  commonChanges: [
    { name: "Group size", text: "Use a group of k instead of two and reverse each group before joining it." },
    { name: "Recursion", text: "Swap the first pair, then attach the recursive answer for the rest." },
  ],
  patterns: [
    { name: "Dummy head", text: "A dummy node gives the first pair the same previous node as every other pair." },
    { name: "Save before relink", text: "Write the links in an order that never loses the rest of the chain." },
  ],
};
