// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: "Filter by interval and amount, count distinct users",
  templateName: 'the-number-of-users-that-are-eligible-for-discount',
  title: 'The Number of Users That Are Eligible for Discount',
  similarProblems: [
    { number: 1141, title: "User Activity for the Past 30 Days I", relation: "similar_to", pattern: "count distinct users inside a date range" },
    { number: 1084, title: "Sales Analysis III", relation: "similar_to", pattern: "filter rows by a date window before grouping" },
  ],
  code: python,
  commonChanges: [
    { name: "Boundaries", text: "Decide whether both ends of the date interval count; here they do, so use an inclusive between." },
    { name: "Distinct versus rows", text: "Count distinct users, not purchase rows, since one user may buy many times." },
  ],
  patterns: [
    { name: "Filter then distinct", text: "Apply the date and amount filters first, then count each qualifying user once." },
    { name: "Inclusive bounds", text: "Both interval ends and the minimum amount count, so use at-least and between comparisons." },
  ],
};
