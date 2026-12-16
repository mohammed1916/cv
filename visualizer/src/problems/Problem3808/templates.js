// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template groups events by user and keeps the users whose pattern passes the consistency check.

const SIMILAR = [
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group rows by a key and filter the groups by a count rule' },
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'group rows by user and filter by a rule' },
];

const CODE = `from collections import defaultdict

def consistent_users(rows):
    by_user = defaultdict(list)
    for user, label in rows:
        by_user[user].append(label)
    return sorted(u for u, labels in by_user.items() if len(set(labels)) == 1)
`;

export const template = {
  category: 'Aggregation',
  pattern: 'Group then check each group',
  templateName: 'group-consistency-check',
  title: 'Find emotionally consistent users',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Consistency rule', text: 'Change the check to the rule in the statement, such as a streak or a ratio.' },
    { name: 'Order', text: 'Sort the output in the order the statement gives.' },
  ],
  patterns: [
    { name: 'Per-user list', text: 'Collect each user’s values before testing the rule.' },
    { name: 'Group test', text: 'The rule applies to a whole group, not to single rows.' },
  ],
};
