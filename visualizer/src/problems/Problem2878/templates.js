// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a table row count: the size of a data frame is its number of rows and columns.

const SIMILAR = [
  { number: 2877, title: 'Create a DataFrame from List', relation: 'similar_to', pattern: 'build or inspect a table from rows' },
  { number: 2879, title: 'Create a DataFrame from Dict', relation: 'similar_to', pattern: 'read the shape of a table' },
];

const CODE = `def get_size(students):
    rows = len(students)
    cols = len(students[0]) if rows else 0
    return [rows, cols]
`;

export const template = {
  category: 'Data',
  pattern: 'Table shape',
  templateName: 'table-shape-rows-cols',
  title: 'Get the size of a DataFrame',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Empty table', text: 'Return zero columns when the table has no rows.' },
    { name: 'Output format', text: 'Return a tuple or a named record instead of a list.' },
  ],
  patterns: [
    { name: 'Count rows and columns', text: 'The shape is read from the length of the table and its first row.' },
    { name: 'Guard the empty case', text: 'Check for empty input before reading the first row.' },
  ],
};
