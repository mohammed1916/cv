-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a filter on NULL values: keep rows where the rating is missing, not where it is zero.

export const template = {
  category: 'SQL',
  pattern: 'Filter with IS NULL',
  templateName: 'sql-null-filter',
  title: 'Books with NULL ratings',
  similarProblems: [
    { number: 584, title: 'Find Customer Referee', relation: 'similar_to', pattern: 'a NULL check decides which rows are returned' },
    { number: 595, title: 'Big Countries', relation: 'similar_to', pattern: 'filter rows with a simple condition' },
  ],
  code: `SELECT book_id, title
FROM books
WHERE rating IS NULL
ORDER BY book_id;
`,
  commonChanges: [
    { name: 'Missing value', text: 'Use IS NOT NULL to keep the rows that do have a value.' },
    { name: 'Columns', text: 'Change the selected columns when the report needs more fields.' },
  ],
  patterns: [
    { name: 'NULL is not zero', text: 'A missing value and a zero are different and need separate tests.' },
  ],
};
