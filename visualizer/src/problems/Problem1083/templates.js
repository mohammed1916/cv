// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL grouping",
  pattern: "Group and condition",
  templateName: "problem1083-group-and-condition",
  title: "Sales analysis II",
  similarProblems: [
    { number: 1084, title: "Sales Analysis III", relation: 'similar_to', pattern: "group and filter by condition" },
    { number: 1045, title: "Customers Who Bought All Products", relation: 'similar_to', pattern: "group and test coverage" },
  ],
  code: python,
  commonChanges: [
    { name: "Condition", text: "Use conditional counts for each product." },
    { name: "Exclusion", text: "Require the count of the excluded product to be zero." },
  ],
  patterns: [
    { name: "Group then having", text: "Use HAVING with conditional sums." },
    { name: "Join to product", text: "Join the sales table to the product table." },
  ],
};
