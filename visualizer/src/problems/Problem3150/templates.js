// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the filter by a text pattern: keep rows whose content matches a rule, then output them in order.

const SIMILAR = [
  { number: 183, title: 'Customers Who Never Order', relation: 'similar_to', pattern: 'keep rows that do not meet a second condition' },
];

const CODE = `# Sketch in Python: rows are dicts with an id and a content string.
import re

def invalid_tweets(rows):
    out = []
    for r in rows:
        if len(r["content"]) > 15:
            out.append(r["tweet_id"])
    return sorted(out)
`;

export const template = {
  category: 'SQL',
  pattern: 'Filter rows by a text rule',
  templateName: 'filter-text-rule',
  title: 'Invalid tweets II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Length rule', text: 'Change the length threshold to the statement value.' },
    { name: 'Sort order', text: 'Change the output sort when the query needs a different order.' },
  ],
  patterns: [
    { name: 'Row filter', text: 'Each row is kept or dropped on its own values.' },
    { name: 'Sorted output', text: 'The final list is ordered by the key in the statement.' },
  ],
};
