// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Order each state’s cities alphabetically, join them into one comma-separated text per state, and list the states in order.

const SIMILAR = [
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'rank values inside SQL' },
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank inside each group' },
  { number: 1077, title: 'Project Employees III', relation: 'similar_to', pattern: 'grouped rows with an ordering' },
];

const CODE = `SELECT state, GROUP_CONCAT(city ORDER BY city SEPARATOR ', ') AS cities
FROM Cities
GROUP BY state
ORDER BY state
`;

export const template = {
  category: 'Database',
  pattern: 'Ordered group concatenation',
  templateName: 'ordered-group-concat',
  title: 'Find Cities in Each State',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Separator', text: 'Change the separator text to match the rule.' },
    { name: 'Ordering', text: 'Sort the list inside each group.' },
    { name: 'Empty group', text: 'A state with no cities does not appear.' },
  ],
  patterns: [
    { name: 'Ordered aggregate', text: 'GROUP_CONCAT with ORDER BY keeps the list sorted.' },
    { name: 'One row per group', text: 'Each state gets one text value.' },
    { name: 'Stable output', text: 'Order the states too.' },
  ],
};
