// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Close the ring and cut",
  templateName: "rotate-list-ring",
  title: "Rotate List",
  similarProblems: [
    { number: 189, title: "Rotate Array", relation: 'similar_to', pattern: "close the ring and cut" },
    { number: 206, title: "Reverse Linked List", relation: 'similar_to', pattern: "close the ring and cut" },
    { number: 19, title: "Remove Nth Node From End of List", relation: 'similar_to', pattern: "close the ring and cut" },
  ],
  code: python,
  commonChanges: [
    { name: "Left rotation", text: "Cut at index k instead of length minus k." },
    { name: "Array version", text: "Rotate by reversing the whole array and then both parts." },
  ],
  patterns: [
    { name: "Modulo", text: "Rotating by the length gives the same list, so use k modulo length." },
    { name: "Find the new tail", text: "The new tail is the node length minus k minus one steps from the head." },
  ],
};
