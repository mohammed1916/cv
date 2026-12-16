// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Normalise each pair so both directions share one key, then count and sum per key.

const SIMILAR = [
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'anti join to find missing matches' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group count filtered by HAVING' },
  { number: 1251, title: 'Average Selling Price', relation: 'similar_to', pattern: 'weighted aggregate per group' },
];

const CODE = `SELECT CASE WHEN from_id < to_id THEN from_id ELSE to_id END AS person1,
       CASE WHEN from_id < to_id THEN to_id ELSE from_id END AS person2,
       COUNT(*) AS call_count, SUM(duration) AS total_duration
FROM Calls
GROUP BY person1, person2
ORDER BY person1, person2
`;

export const template = {
  category: 'Database',
  pattern: 'Unordered pair key, then aggregate',
  templateName: 'unordered-pair-key',
  title: 'Number of Calls Between Two Persons',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Use the ordered pair when direction matters.' },
    { name: 'Aggregates', text: 'Add MIN or MAX when the rule needs a range per pair.' },
    { name: 'Ties', text: 'Order the pair so the smaller id always comes first.' },
  ],
  patterns: [
    { name: 'Canonical key', text: 'Sort the two ids so both directions land in one group.' },
    { name: 'Group then sum', text: 'Count and sum inside the same group.' },
    { name: 'Stable order', text: 'Sort by the pair key.' },
  ],
};
