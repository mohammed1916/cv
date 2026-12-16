// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: "general_pattern", pattern: "reshape the columns of a table" },
  { number: 1757, title: "Recyclable and Low Fat Products", relation: "general_pattern", pattern: "select and convert columns" },
];

const CODE = "SELECT CAST(price AS DECIMAL(10, 2)) AS price\nFROM Products\n";

export const template = {
  category: "SQL",
  pattern: "Cast a column to a new type",
  templateName: "cast-column-type",
  title: "Change Data Type",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Cast", text: "A column changes type in the output." },
    { name: "Format", text: "Floats keep their decimal part." },
    { name: "Rows", text: "Each row keeps its value." },
  ],
  patterns: [
    { name: "Type conversion", text: "Make the value the type the output asks for." },
    { name: "Explicit scale", text: "Set the decimal places in the cast." },
    { name: "Column only", text: "Other columns stay unchanged." },
  ],
};
