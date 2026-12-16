// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Stack two tables that share the same columns, so each row of the first is followed by every row of the second.

const SIMILAR = [
  { number: 1378, title: "Replace Employee ID With The Unique Identifier", relation: "general_pattern", pattern: "join and rename columns" },
  { number: 176, title: "Second Highest Salary", relation: "general_pattern", pattern: "one table operation on rows" },
  { number: 175, title: "Combine Two Tables", relation: "general_pattern", pattern: "combine two tables" },
];

const CODE = `def concatenate_students(df1, df2):
    return pd.concat([df1, df2], ignore_index=True)
`;

export const template = {
  category: "Database",
  pattern: "Stack two tables with the same columns",
  templateName: "stack-two-tables-pandas",
  title: "Reshape data by concatenating two tables",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Column order", text: "Reorder columns when the output must have a set order." },
    { name: "Duplicates", text: "Drop duplicate rows when repeats must go." },
    { name: "Index", text: "Keep the old index when the statement asks for it." },
  ],
  patterns: [
    { name: "Stack rows", text: "Concatenation puts one table under the other." },
    { name: "Same columns", text: "Shared columns keep the rows aligned." },
    { name: "Reset index", text: "A new index keeps the output tidy." },
  ],
};
