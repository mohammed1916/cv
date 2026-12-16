// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a column update: rewrite one column per row from its current value, leaving the rest unchanged.

const SIMILAR = [
  { number: 2880, title: 'Select Data', relation: 'similar_to', pattern: 'build each output row from input fields' },
  { number: 2877, title: 'Create a DataFrame from List', relation: 'similar_to', pattern: 'a table built from rows' },
];

const CODE = `def modify_salary_column(employees):
    out = []
    for row in employees:
        new_row = dict(row)
        new_row["salary"] = row["salary"] * 2    # only this column changes
        out.append(new_row)
    return out
`;

export const template = {
  category: 'Data',
  pattern: 'Update one column',
  templateName: 'update-one-column',
  title: 'Modify columns',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rule', text: 'Change the update rule applied to the column.' },
    { name: 'Column', text: 'Change which column is rewritten.' },
  ],
  patterns: [
    { name: 'Copy the row', text: 'Each row is copied so the input stays unchanged.' },
    { name: 'Single field change', text: 'Only the target field is replaced.' },
  ],
};
