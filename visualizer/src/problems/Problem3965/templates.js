// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Bottom-up finish times',
  templateName: 'problem3965-main',
  title: 'Finish Time of Tasks I',
  similarProblems: [
    { number: 1376, title: "Time Needed to Inform All Employees", relation: "similar_to", pattern: "children finish before the parent, so combine child results bottom-up" },
    { number: 124, title: "Binary Tree Maximum Path Sum", relation: "similar_to", pattern: "post-order pass where each node combines its children values" },
    { number: 543, title: "Diameter of Binary Tree", relation: "similar_to", pattern: "one bottom-up pass combining the best and second best child" },
  ],
  code: python,
  commonChanges: [
    { name: "Combine rule", text: "The parent here uses twice the latest child finish minus the earliest, plus its own duration. A different rule only changes that one line." },
    { name: "Leaf value", text: "A leaf finishes after its own duration. If leaves had a start delay, add it there." },
    { name: "Iterative order", text: "Build a parent-first order with a stack, then walk it backwards to avoid deep recursion." },
  ],
  patterns: [
    { name: "Bottom-up finish times", text: "Finish leaves after their own duration; each parent finishes from the earliest and latest child finish plus its own duration." },
    { name: "Reverse parent-first order", text: "Reversing a parent-first listing guarantees every child is done before its parent." },
    { name: "Single node", text: "A lone root is a leaf, so its answer is just its own duration." },
  ],
};
