// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Classify and group",
  templateName: "problem1127-classify-and-group",
  title: "User purchase platform",
  similarProblems: [
    { number: 1126, title: "Active Businesses", relation: 'similar_to', pattern: "conditional counting" },
    { number: 1174, title: "Immediate Food Delivery II", relation: 'similar_to', pattern: "group with a condition" },
  ],
  code: python,
  commonChanges: [
    { name: "Buckets", text: "Add or remove platform buckets." },
    { name: "Empty rows", text: "Union with a base list to show zeros." },
  ],
  patterns: [
    { name: "Per-user set", text: "Compute the platform set per user per day." },
    { name: "Case labels", text: "Use CASE to label buckets." },
  ],
};
