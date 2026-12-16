// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Keep rows with no match.
import { python } from './algorithm';

const SIMILAR = [
  { number: 183, title: "Customers Who Never Order", relation: "similar_to", pattern: "keep rows with no partner row" },
  { number: 1581, title: "Customer Who Visited but Did Not Make Any Transactions", relation: "similar_to", pattern: "find rows absent from a second table" },
  { number: 1378, title: "Replace Employee ID With The Unique Identifier", relation: "similar_to", pattern: "a left join that keeps unmatched rows" },
];

export const template = {
  category: "SQL Anti-Join",
  pattern: "Keep rows with no match",
  templateName: "keep-rows-with-no-match",
  title: "Students With Invalid Departments",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Method", text: "Use a left join and a null test, or NOT EXISTS, with the same result." },
    { name: "Output", text: "Select different columns without changing the match." },
  ],
  patterns: [
    { name: "Null means absent", text: "A left join gives null columns when nothing matches." },
    { name: "Foreign key check", text: "The query finds broken references." },
  ],
};
