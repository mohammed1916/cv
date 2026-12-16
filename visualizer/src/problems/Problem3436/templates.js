// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a SQL-style filter that keeps rows whose text matches a regular expression.

const SIMILAR = [
  { number: 196, title: 'Delete Duplicate Emails', relation: 'similar_to', pattern: 'a rule on the email text decides which rows stay' },
  { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'filter or group rows by an email value' },
];

const CODE = `import re

EMAIL = re.compile(r"^[A-Za-z][A-Za-z0-9_.-]*@example\\.com$")

def valid_emails(users):
    # users: (user_id, email); keep rows that match the local-part and domain rule
    return sorted(uid for uid, email in users if EMAIL.match(email))
`;

export const template = {
  category: 'Database',
  pattern: 'Filter by a text rule',
  templateName: 'regex-email-filter',
  title: 'Keep rows with a valid email format',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Local part', text: 'Change the first-character and allowed-character classes for the local part.' },
    { name: 'Domain', text: 'Change the domain text to match the required host.' },
    { name: 'Order', text: 'Change the sort key for the output ids.' },
  ],
  patterns: [
    { name: 'Anchored match', text: 'Anchor the pattern at both ends so the whole value must match.' },
    { name: 'Row-by-row test', text: 'Each row is tested on its own, so the rule is easy to check.' },
  ],
};
