// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template filters rows by status and idle time, then returns the ids in order.

const SIMILAR = [
  { number: 183, title: 'Customers Who Never Order', relation: 'similar_to', pattern: 'filter rows that have no matching activity' },
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compare a row with its neighbours by time or order' },
];

const CODE = `def find_zombie_sessions(sessions, now, idle):
    ids = [s["session_id"] for s in sessions
           if s["status"] == "open" and now - s["last_activity"] >= idle]
    return sorted(ids)
`;

export const template = {
  category: 'Database',
  pattern: 'Filter rows by state and age',
  templateName: 'state-age-filter',
  title: 'Find zombie sessions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Idle rule', text: 'Change the comparison to strictly greater when the threshold is exclusive.' },
    { name: 'Order', text: 'Change the sort key when the output must follow another column.' },
  ],
  patterns: [
    { name: 'Filter first', text: 'Each row is judged on its own state and age before any grouping.' },
    { name: 'Ordered output', text: 'The ids are returned in a fixed order so the result is predictable.' },
  ],
};
