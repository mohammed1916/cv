// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Prefix flow bound",
  templateName: "prefix-flow-bound",
  title: "Super Washing Machines",
  similarProblems: [
    { number: 135, title: "Candy", relation: 'similar_to', pattern: "prefix flow bound" },
    { number: 134, title: "Gas Station", relation: 'similar_to', pattern: "prefix flow bound" },
  ],
  code: python,
  commonChanges: [
    { name: "Rule per move", text: "Change how many items can move per round and the max rule changes." },
    { name: "Check first", text: "Test divisibility before computing flows." },
  ],
  patterns: [
    { name: "Boundary flow", text: "Net items crossing each gap set a lower bound on moves." },
    { name: "Single machine out", text: "A machine can only send one item per move, so large surpluses cost their size." },
  ],
};
