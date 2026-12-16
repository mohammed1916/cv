import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Pandas",
  pattern: "Pandas approach",
  templateName: "create-a-dataframe-from-list",
  title: "Create a DataFrame from List",
  similarProblems: [
    { number: 2878, title: "Get the Size of a DataFrame", relation: "similar_to", pattern: "basic pandas DataFrame construction and shape" },
    { number: 2880, title: "Select Data", relation: "similar_to", pattern: "read rows and columns from a DataFrame" },
    { number: 2879, title: "Display the First Three Rows", relation: "similar_to", pattern: "inspect the top rows of a DataFrame" },
  ],
  code: python,
  commonChanges: [
    { name: "Dict of columns", text: "Build from a dict of columns instead of a list of rows when data comes column by column." },
    { name: "Typed columns", text: "Pass a dtype mapping if some columns must be integer or string rather than inferred." },
  ],
  patterns: [
    { name: "Create a DataFrame from List", text: "Build a table from a list of rows and a list of column names, where each row keeps its own position. The" },
    { name: "Row order kept", text: "Each list entry becomes one row in order; the column list only names the fields." },
    { name: "Constructor call", text: "pd.DataFrame(rows, columns=names) is the whole solution." },
  ],
};
