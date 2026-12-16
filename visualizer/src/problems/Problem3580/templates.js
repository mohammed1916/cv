// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a window function: take each employee's three latest reviews, then compare the oldest and newest.

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'look at a fixed number of consecutive rows' },
  { number: 1321, title: 'Restaurant Growth', relation: 'similar_to', pattern: 'compare values across ordered rows' },
];

const CODE = `from collections import defaultdict

def consistently_improving(reviews):
    # reviews: (employee_id, review_date, rating), keep the three most recent distinct dates
    by_emp = defaultdict(dict)
    for emp, date, rating in reviews:
        by_emp[emp][date] = rating
    out = []
    for emp, days in by_emp.items():
        if len(days) < 3:
            continue
        recent = sorted(days)[-3:]
        ratings = [days[d] for d in recent]
        if ratings[0] < ratings[1] < ratings[2]:
            out.append((emp, ratings[2] - ratings[0]))
    return sorted(out)
`;

export const template = {
  category: 'Database',
  pattern: 'Latest three rows, strict rise',
  templateName: 'latest-three-rise',
  title: 'Employees whose latest reviews keep rising',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'Change the count of recent reviews to look at.' },
    { name: 'Direction', text: 'Change the strict comparison when equal ratings should count.' },
    { name: 'Output', text: 'Change the difference column when the output differs.' },
  ],
  patterns: [
    { name: 'Latest rows', text: 'Sorting by date gives the most recent rows per person.' },
    { name: 'Strict chain', text: 'Each step must rise over the one before.' },
  ],
};
