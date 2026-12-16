-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a filter then group: keep candidates whose skills meet the rule, then check that every skill is covered.

export const template = {
  category: 'SQL',
  pattern: 'Filter, group and check full coverage',
  templateName: 'sql-coverage-check',
  title: 'Find candidates for data scientist position II',
  similarProblems: [
    { number: 1487, title: 'Making File Names Unique', relation: 'similar_to', pattern: 'group items and check a per-group condition' },
    { number: 586, title: 'Customer Placing the Largest Number of Orders', relation: 'similar_to', pattern: 'count rows per group and keep the matching group' },
  ],
  code: `SELECT c.candidate_id
FROM candidates c
JOIN skills s ON s.candidate_id = c.candidate_id
WHERE (s.skill = 'Python' AND s.proficiency >= 0)
GROUP BY c.candidate_id
HAVING COUNT(DISTINCT s.skill) = 3
ORDER BY c.candidate_id;
`,
  commonChanges: [
    { name: 'Required skills', text: 'Change the list of skills; the distinct-count test stays the same.' },
    { name: 'Score rule', text: 'Change the proficiency filter to match the score rule.' },
  ],
  patterns: [
    { name: 'Full coverage', text: 'A group qualifies when its distinct count equals the number of required items.' },
  ],
};
