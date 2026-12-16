// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def create_bonus_column(employees):
    employees["bonus"] = employees["salary"] * 2     # one expression for every row
    return employees
`;

export const template = {
  category: 'Data Frames',
  pattern: 'Add a derived column',
  templateName: 'derived-column-expression',
  title: 'Add a column computed from another column',
  similarProblems: [
    { number: 2884, title: "Modify Columns", relation: "similar_to", pattern: "change a column by computing it from another" },
    { number: 2880, title: "Select Data", relation: "similar_to", pattern: "pick columns from a DataFrame" },
    { number: 2882, title: "Drop Duplicate Rows", relation: "similar_to", pattern: "another pandas table operation" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Expression", text: "Replace the doubling with the calculation the column needs." },
    { name: "Copy", text: "Make a copy first when the original table must not change." },
    { name: "Missing values", text: "Handle empty cells in the source column before the expression." },
  ],
  patterns: [
    { name: "Whole column at once", text: "One expression fills every row without a loop." },
    { name: "Keep the original columns", text: "The new column is added beside the existing ones." },
    { name: "Return the table", text: "The function gives back the changed table." },
  ],
};
