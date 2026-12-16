// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a column selection: keep the named columns in the order asked for, for each row.

const SIMILAR = [
  { number: 2877, title: 'Create a DataFrame from List', relation: 'similar_to', pattern: 'build a table from rows' },
  { number: 2879, title: 'Create a DataFrame from Dict', relation: 'similar_to', pattern: 'read named columns from a table' },
];

const CODE = `def select_data(students):
    # students: list of dicts; keep the requested columns in the same order
    return [{"student_id": s["student_id"], "age": s["age"]} for s in students]
`;

export const template = {
  category: 'Data',
  pattern: 'Pick named columns',
  templateName: 'select-named-columns',
  title: 'Select data',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Columns', text: 'Change the list of column names to keep.' },
    { name: 'Row filter', text: 'Add a condition to keep only some rows.' },
  ],
  patterns: [
    { name: 'Project columns', text: 'Each row is rebuilt with only the chosen fields.' },
    { name: 'Keep the order', text: 'Output rows follow the input order.' },
  ],
};
