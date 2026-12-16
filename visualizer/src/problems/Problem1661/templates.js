// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pair each start with its end, take the difference, then average per machine.

const SIMILAR = [
  { number: 1251, title: 'Average Selling Price', relation: 'similar_to', pattern: 'weighted average per group' },
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group count filtered by HAVING' },
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'group by with a date filter' },
];

const CODE = `SELECT s.machine_id, ROUND(AVG(e.timestamp - s.timestamp), 3) AS processing_time
FROM Activity s
JOIN Activity e
  ON e.machine_id = s.machine_id AND e.process_id = s.process_id
WHERE s.activity_type = 'start' AND e.activity_type = 'end'
GROUP BY s.machine_id
ORDER BY s.machine_id
`;

export const template = {
  category: 'Database',
  pattern: 'Pair start and end, then average',
  templateName: 'pair-then-average',
  title: 'Average Time of Process per Machine',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pairing key', text: 'Match start and end rows on the machine and process pair.' },
    { name: 'Rounding', text: 'Round after averaging, not before.' },
    { name: 'Missing end', text: 'Unmatched starts are left out by the inner join.' },
  ],
  patterns: [
    { name: 'Self join', text: 'One table joined to itself pairs related events.' },
    { name: 'Average last', text: 'Group first, then average the paired durations.' },
    { name: 'Stable order', text: 'Sort the output by the group key.' },
  ],
};
