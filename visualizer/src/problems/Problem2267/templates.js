// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Dynamic programming over reachable balances",
  templateName: "check-if-there-is-a-valid-parentheses-string-path",
  title: "Check if There Is a Valid Parentheses String Path",
  similarProblems: [
    { number: 20, title: "Valid Parentheses", relation: "similar_to", pattern: "a balance that must never drop below zero" },
    { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "count or test reachability over grid moves" },
    { number: 22, title: "Generate Parentheses", relation: "similar_to", pattern: "track the open balance while building" },
  ],
  code: python,
  commonChanges: [
    { name: "Bound the balance", text: "Prune any balance greater than the cells left, since it can never return to zero." },
    { name: "Odd length", text: "If the path length is odd the answer is false before any search." },
  ],
  patterns: [
    { name: "Set of balances", text: "Store the reachable balances at each cell as a set or bit mask, merged from the top and left neighbours." },
    { name: "Valid end", text: "The path is valid when balance zero is reachable at the last cell." },
  ],
};
