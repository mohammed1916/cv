// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL join",
  pattern: "Join and project",
  templateName: "problem1068-join-and-project",
  title: "Product sales analysis I",
  similarProblems: [
    { number: 1378, title: "Replace Employee ID With The Unique Identifier", relation: 'similar_to', pattern: "join and show a lookup column" },
    { number: 1581, title: "Customer Who Visited but Did Not Make Any Transactions", relation: 'similar_to', pattern: "join two tables and filter" },
  ],
  code: python,
  commonChanges: [
    { name: "Join type", text: "Use a left join when unmatched rows must stay." },
    { name: "Output columns", text: "Select the columns you need from either table." },
  ],
  patterns: [
    { name: "Join on key", text: "Match rows by product id." },
    { name: "Select columns", text: "Pick only the columns in the result." },
  ],
};
