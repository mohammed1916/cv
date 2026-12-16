// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an anti-join: keep the sessions that have no matching ad-free row.

const SIMILAR = [
  { number: 183, title: 'Customers Who Never Order', relation: 'similar_to', pattern: 'anti-join with NOT EXISTS or a left join' },
  { number: 1581, title: 'Customer Who Visited but Did Not Make Any Transactions', relation: 'similar_to', pattern: 'keep rows that have no match elsewhere' },
];

const CODE = `SELECT p.user_id, p.session_start, p.duration
FROM Playback AS p
WHERE NOT EXISTS (
    SELECT 1
    FROM Ads AS a
    WHERE a.user_id = p.user_id
      AND a.timestamp >= p.session_start
      AND a.timestamp <= p.session_start + p.duration
);
`;

export const template = {
  category: 'Database',
  pattern: 'Anti-join for missing matches',
  templateName: 'anti-join-interval',
  title: 'Sessions without an ad during playback',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Interval edges', text: 'Change the comparison to strict or inclusive when the boundaries differ.' },
    { name: 'Missing match', text: 'Use a left join with a null test when the NOT EXISTS form is not wanted.' },
    { name: 'Output', text: 'Select only the requested columns.' },
  ],
  patterns: [
    { name: 'Interval containment', text: 'A match is an ad whose time lies inside the session window.' },
    { name: 'Negated existence', text: 'NOT EXISTS keeps a row only when no related row qualifies.' },
    { name: 'One scan per row', text: 'The correlated subquery is evaluated per session, so indexes on the join columns help.' },
  ],
};
