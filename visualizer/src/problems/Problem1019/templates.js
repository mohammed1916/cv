// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Stack",
  pattern: "Monotonic stack",
  templateName: "problem1019-monotonic-stack",
  title: "Next Greater Node In Linked List",
  similarProblems: [
    { number: 496, title: "Next Greater Element I", relation: 'similar_to', pattern: "waiting stack" },
    { number: 739, title: "Daily Temperatures", relation: 'similar_to', pattern: "distance to the next larger value" },
    { number: 503, title: "Next Greater Element II", relation: 'similar_to', pattern: "circular next greater" },
  ],
  code: python,
  commonChanges: [
    { name: "List form", text: "Copy the list into an array so a stack of indices works." },
    { name: "Missing next", text: "A value never popped gets 0." },
  ],
  patterns: [
    { name: "Waiting stack", text: "Hold indices still waiting for a greater value." },
    { name: "Pop on larger", text: "A larger value settles all smaller waiting ones." },
  ],
};
