// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Walk the brackets',
  templateName: 'problem2303-main',
  title: 'Calculate Amount Paid in Taxes',
  similarProblems: [
    { number: 12, title: "Integer to Roman", relation: "similar_to", pattern: "walk ordered thresholds and take a slice from each" },
    { number: 168, title: "Excel Sheet Column Title", relation: "similar_to", pattern: "peel the number apart level by level" },
  ],
  code: python,
  commonChanges: [
    { name: "Marginal rates", text: "A single flat rate would need only one multiplication; brackets need one per slice." },
    { name: "Over the top", text: "Income above the last bracket usually belongs to the last bracket, so cap by the bracket bound only when it is below the income." },
  ],
  patterns: [
    { name: "Slice per bracket", text: "Each bracket taxes only the part between its previous bound and the smaller of its bound and the income." },
    { name: "Stop early", text: "Stop when the income is fully covered." },
  ],
};
