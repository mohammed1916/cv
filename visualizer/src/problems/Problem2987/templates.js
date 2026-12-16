import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Database",
  pattern: "Overall and per-city averages",
  templateName: "find-expensive-cities",
  title: "Find Expensive Cities",
  similarProblems: [
    { number: 1075, title: "Project Employees I", relation: "similar_to", pattern: "average per group in SQL" },
    { number: 1251, title: "Average Selling Price", relation: "similar_to", pattern: "average from a joined table" },
  ],
  code: python,
  commonChanges: [
    { name: "Median", text: "Replace the average with a percentile function if available." },
    { name: "Group size", text: "Add a minimum number of listings with HAVING." },
  ],
  patterns: [
    { name: "Overall and per-city averages", text: "Compute the overall average, then compare each city's average with it." },
    { name: "Overall average", text: "Compute one overall average for all listings first." },
    { name: "City average", text: "Group by city and keep cities whose average is higher." },
  ],
};
