// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a group-by per season with a sum and a leader per group.

const SIMILAR = [
  { number: 1193, title: 'Monthly Transactions I', relation: 'similar_to', pattern: 'group rows by a period and aggregate' },
  { number: 1867, title: 'Orders With Maximum Quantity Above Average', relation: 'similar_to', pattern: 'group, then compare with a threshold' },
];

const CODE = `from collections import defaultdict

SEASON = {12: "Winter", 1: "Winter", 2: "Winter", 3: "Spring", 4: "Spring", 5: "Spring",
          6: "Summer", 7: "Summer", 8: "Summer", 9: "Autumn", 10: "Autumn", 11: "Autumn"}

def leading_category_by_season(sales):
    # sales: (month, category, quantity, price)
    totals = defaultdict(lambda: defaultdict(int))
    for month, category, qty, price in sales:
        totals[SEASON[month]][category] += qty * price
    out = {}
    for season, by_cat in totals.items():
        out[season] = sorted(by_cat.items(), key=lambda kv: (-kv[1], kv[0]))[0][0]
    return out
`;

export const template = {
  category: 'Database',
  pattern: 'Group by season, pick the leader',
  templateName: 'group-season-leader',
  title: 'Leading category by season',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Season map', text: 'Change the month-to-season mapping when the calendar is different.' },
    { name: 'Revenue', text: 'Change the revenue formula when the value is computed differently.' },
    { name: 'Ties', text: 'Change the tie order when another category should win.' },
  ],
  patterns: [
    { name: 'Two-level group', text: 'Totals are kept per season and per category.' },
    { name: 'Leader per group', text: 'Each group keeps the category with the largest total.' },
  ],
};
