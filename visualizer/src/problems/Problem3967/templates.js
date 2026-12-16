import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Try every root, combine child finish times",
  templateName: "finish-time-of-tasks-ii",
  title: "Finish Time of Tasks II",
  similarProblems: [
    { number: 834, title: "Sum of Distances in Tree", relation: "similar_to", pattern: "a quantity that depends on the chosen root, computed with child results" },
    { number: 310, title: "Minimum Height Trees", relation: "similar_to", pattern: "choose the best root among all nodes" },
    { number: 1376, title: "Time Needed to Inform All Employees", relation: "similar_to", pattern: "bottom-up time through a rooted tree" },
  ],
  code: python,
  commonChanges: [
    { name: "Faster than every root", text: "Trying each root re-runs the pass each time. Rerooting reuses child results so the best root is found in linear total time." },
    { name: "Combine rule", text: "The parent rule uses the earliest and latest child finish. Change that line if the rule changes." },
    { name: "Deep trees", text: "Replace the recursive finish helper with an explicit stack when the tree can be a long chain." },
  ],
  patterns: [
    { name: "Root-dependent recursion", text: "For each candidate root, finish each child first, then combine the earliest and latest child finish with the parent duration." },
    { name: "Parent skip", text: "In an undirected tree list, skip the neighbour you came from so the walk never loops back." },
    { name: "Leaf case", text: "A node with no children returns its own base duration." },
  ],
};
