// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a lookup join followed by a conditional expression per row.

const SIMILAR = [
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'conditional or ranked selection over one table' },
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'join to a second table and filter by the match' },
];

const CODE = `SELECT e.left_operand, e.operator, e.right_operand,
       CASE WHEN e.operator = '<' THEN (l.value < r.value)
            ELSE (l.value = r.value) END AS value
FROM Expressions AS e
JOIN Variables AS l ON l.name = e.left_operand
JOIN Variables AS r ON r.name = e.right_operand;
`;

export const template = {
  category: 'Database',
  pattern: 'Join a lookup twice and compute a case',
  templateName: 'self-lookup-case',
  title: 'Evaluate a boolean expression from a variables table',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Lookup count', text: 'Join the lookup table once per operand that needs a value.' },
    { name: 'Operator set', text: 'Add one WHEN branch for each operator in the CASE expression.' },
    { name: 'Output shape', text: 'Select only the columns the question asks for, and rename them to the required aliases.' },
  ],
  patterns: [
    { name: 'Two aliases, one table', text: 'Each operand gets its own alias so the same table can supply both sides.' },
    { name: 'Case over the operator', text: 'Branch on the operator text and return the boolean value for each row.' },
    { name: 'Inner join keeps matches', text: 'Rows whose names are missing in the lookup are dropped by an inner join.' },
  ],
};
