// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a filter-and-group pass: keep rows that meet the activity rule, then deduplicate by user.

const SIMILAR = [
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'filter activity rows by a date window and group by user' },
  { number: 1204, title: 'Last Person to Fit in the Bus', relation: 'similar_to', pattern: 'select rows by a running condition' },
];

const CODE = `def find_active_users(users):
    # users: list of dicts with "user_id" and "activity_count"
    seen = set()
    result = []
    for row in users:
        uid = row["user_id"]
        if row["activity_count"] >= 5 and uid not in seen:
            seen.add(uid)
            result.append(uid)
    return result
`;

export const template = {
  category: 'Database',
  pattern: 'Filter then distinct',
  templateName: 'filter-distinct-by-key',
  title: 'Find active users',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Change the activity count threshold in the filter.' },
    { name: 'Distinct key', text: 'Deduplicate on a different column when the key changes.' },
  ],
  patterns: [
    { name: 'Filter first', text: 'Drop rows that fail the rule before grouping.' },
    { name: 'Distinct by key', text: 'Keep the first row for each key so each user appears once.' },
  ],
};
