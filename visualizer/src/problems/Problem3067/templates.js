// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "DFS per root",
  templateName: "count-pairs-of-connectable-servers-in-a-weighted-tree-network",
  title: "Count Pairs of Connectable Servers in a Weighted Tree Network",
  similarProblems: [
    { number: 834, title: 'Sum of Distances in Tree', relation: 'similar_to', pattern: 'run a DFS from each root and accumulate distances' },
    { number: 1245, title: 'Tree Diameter', relation: 'similar_to', pattern: 'DFS on a tree with weights' },
  ],
  code: python,
  commonChanges: [
    { name: 'Divisibility rule', text: 'Change the test on path weight; the DFS stays the same.' },
    { name: 'Reuse a root', text: 'A reroot technique avoids repeating the DFS for every server.' },
  ],
  patterns: [
    { name: 'One DFS per server', text: 'From each root, count nodes per branch whose path weight divides the speed.' },
    { name: 'Pair across branches', text: 'Multiply counts from different branches and add them up.' },
  ],
};
