// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Cycles and chains of a functional graph",
  templateName: "maximum-employees-to-be-invited-to-a-meeting",
  title: "Maximum Employees to Be Invited to a Meeting",
  similarProblems: [
    { number: 207, title: "Course Schedule", relation: "similar_to", pattern: "cycle detection by peeling nodes with no incoming edges" },
    { number: 802, title: "Find Eventual Safe States", relation: "similar_to", pattern: "peel nodes from the outside of a functional-style graph" },
    { number: 565, title: "Array Nesting", relation: "similar_to", pattern: "follow a permutation into its cycles and measure each" },
  ],
  code: python,
  commonChanges: [
    { name: "Mutual pair rule", text: "If seats are only needed for a two-person cycle, add the longest chains hanging into both members; longer cycles cannot take chains." },
    { name: "Different graph", text: "If each person may have several favorites, the graph is no longer functional and the cycle and chain split stops working." },
  ],
  patterns: [
    { name: "Peel then split", text: "Remove nodes with no incoming edge first, then classify what is left as cycles and record chain depth into each cycle member." },
    { name: "Two answers", text: "Take the larger of the longest single cycle and the sum over all two-cycles with their chains." },
  ],
};
