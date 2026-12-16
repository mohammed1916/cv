// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL join",
  pattern: "Filter by date and count",
  templateName: "problem1098-filter-by-date-and-count",
  title: "Unpopular books",
  similarProblems: [
    { number: 1083, title: "Sales Analysis II", relation: 'similar_to', pattern: "group and filter" },
    { number: 1084, title: "Sales Analysis III", relation: 'similar_to', pattern: "group and filter by date" },
  ],
  code: python,
  commonChanges: [
    { name: "Window", text: "Change the date range." },
    { name: "Missing orders", text: "Left join so books without orders count as zero." },
  ],
  patterns: [
    { name: "Left join", text: "Keep books with no orders." },
    { name: "Group and sum", text: "Add quantities and filter." },
  ],
};
