// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the filtered group total: keep rows that match a weekday rule, then total them per month.

const SIMILAR = [
  { number: 176, title: 'Second Highest Salary', relation: 'similar_to', pattern: 'filter rows, then aggregate one value' },
];

const CODE = `# Sketch in Python: rows carry a date string and an amount.
from datetime import date
from collections import defaultdict

def friday_totals(rows):
    totals = defaultdict(int)
    for d, amount in rows:
        y, m, day = map(int, d.split("-"))
        if date(y, m, day).weekday() == 4:   # Friday
            totals[(y, m)] += amount
    return dict(sorted(totals.items()))
`;

export const template = {
  category: 'SQL',
  pattern: 'Filter by weekday, then group by month',
  templateName: 'filter-weekday-group-month',
  title: 'Friday purchases',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Day rule', text: 'Change the weekday value to the day the question names.' },
    { name: 'Period', text: 'Group by week or year instead of month when the question asks.' },
  ],
  patterns: [
    { name: 'Filter then group', text: 'Filter rows first, then aggregate the remaining rows.' },
    { name: 'Calendar check', text: 'Compute the weekday from the date instead of storing it.' },
  ],
};
