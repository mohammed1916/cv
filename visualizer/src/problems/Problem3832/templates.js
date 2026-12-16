// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template groups the events by user and checks that each user's sequence repeats the same pattern.

const SIMILAR = [
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group rows by a key and filter the groups by a rule' },
];

const CODE = `from collections import defaultdict

def persistent_users(rows, length):
    by_user = defaultdict(list)
    for user, action in rows:
        by_user[user].append(action)
    result = []
    for user, seq in by_user.items():
        if len(seq) >= length and len(set(seq[-length:])) == 1:
            result.append(user)
    return sorted(result)
`;

export const template = {
  category: 'Aggregation',
  pattern: 'Group then check a pattern',
  templateName: 'group-pattern-check',
  title: 'Find users with persistent behavior patterns',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pattern rule', text: 'Change the check to the pattern the statement defines.' },
    { name: 'Window', text: 'Change the length of the checked tail to the statement value.' },
  ],
  patterns: [
    { name: 'Per-user sequence', text: 'Keep each user’s events in order before testing.' },
    { name: 'Tail check', text: 'Only the most recent events are compared with the pattern.' },
  ],
};
