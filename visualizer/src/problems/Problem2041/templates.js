// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Total each interview, then keep candidates whose total and experience pass both tests.

const SIMILAR = [
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group count filtered by HAVING' },
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'group by with a date filter' },
  { number: 1251, title: 'Average Selling Price', relation: 'similar_to', pattern: 'weighted aggregate per group' },
];

const CODE = `WITH totals AS (
  SELECT interview_id, SUM(score) AS total_score
  FROM Rounds GROUP BY interview_id)
SELECT c.candidate_id FROM Candidates c
JOIN totals t ON t.interview_id = c.interview_id
WHERE c.years_of_exp >= 2 AND t.total_score > 15
ORDER BY c.candidate_id
`;

export const template = {
  category: 'Database',
  pattern: 'Sum by group, then filter',
  templateName: 'sum-then-filter',
  title: 'Accepted Candidates From the Interviews',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Change the score and experience thresholds in the WHERE clause.' },
    { name: 'Missing rounds', text: 'An interview with no rows has no total, so it drops out of the join.' },
    { name: 'Ordering', text: 'Sort by the id the output asks for.' },
  ],
  patterns: [
    { name: 'Aggregate first', text: 'Sum per interview before the join.' },
    { name: 'Filter after join', text: 'Both conditions apply to joined rows.' },
    { name: 'Stable order', text: 'Sort the final ids.' },
  ],
};
