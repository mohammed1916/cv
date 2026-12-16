// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template normalises each address, then groups the entries with a union-find style merge.

const SIMILAR = [
  { number: 721, title: 'Accounts Merge', relation: 'similar_to', pattern: 'merge groups that share a key with union-find' },
];

const CODE = `from collections import defaultdict

def normalize(email):
    local, domain = email.split("@")
    local = local.split("+")[0].replace(".", "")
    return local + "@" + domain

def unique_email_groups(emails):
    groups = defaultdict(set)
    for e in emails:
        groups[normalize(e)].add(e)
    return [sorted(v) for v in groups.values()]
`;

export const template = {
  category: 'Hashing',
  pattern: 'Normalise then group',
  templateName: 'normalise-group-key',
  title: 'Unique email groups',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Normal form', text: 'Change the normalising rule to the one in the statement.' },
    { name: 'Merge', text: 'Use union-find when two keys link through shared values.' },
  ],
  patterns: [
    { name: 'Canonical key', text: 'Equal canonical forms place entries in one group.' },
    { name: 'Group map', text: 'A map from key to group keeps the grouping in one pass.' },
  ],
};
