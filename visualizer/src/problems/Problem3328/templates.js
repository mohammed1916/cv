-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a grouped list: collect the cities for each state, then order the names inside each group.

export const template = {
  category: 'SQL',
  pattern: 'Group and aggregate text',
  templateName: 'sql-group-concat',
  title: 'Find cities in each state II',
  similarProblems: [
    { number: 584, title: 'Find Customer Referee', relation: 'similar_to', pattern: 'filter rows with a simple condition' },
    { number: 586, title: 'Customer Placing the Largest Number of Orders', relation: 'similar_to', pattern: 'group rows and pick one group' },
  ],
  code: `SELECT state,
       GROUP_CONCAT(city ORDER BY city SEPARATOR ', ') AS cities
FROM cities
GROUP BY state
ORDER BY state;
`,
  commonChanges: [
    { name: 'Order', text: 'Change the ORDER BY inside the concatenation to sort the names differently.' },
    { name: 'Separator', text: 'Change the separator text when the report uses another format.' },
  ],
  patterns: [
    { name: 'Group then join', text: 'Aggregate the values per group into one text field.' },
  ],
};
