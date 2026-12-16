// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: rank and pick the second. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 176, title: "Second Highest Salary", relation: "similar_to", pattern: "rank then pick the second" },
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "rank within a group" },
];

const CODE = "def second_highest_per_dept(employees):\n    df = pd.DataFrame(employees)\nrnk\n";

export const template = {
  category: "Database",
  pattern: "Rank and pick the second",
  templateName: "rank-second-pick",
  title: "Second Highest Salary II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Ties", text: "Equal salaries share a rank." },
    { name: "Second", text: "The second distinct value is returned." },
    { name: "Missing", text: "If there is no second value, return null." },
  ],
  patterns: [
    { name: "Distinct values", text: "Remove duplicate salaries first." },
    { name: "Pick by rank", text: "Select the second value by sorted rank." },
  ],
};
