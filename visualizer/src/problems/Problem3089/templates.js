// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the rolling window count: for each day, count the events inside the last window of days.

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compare rows inside a fixed neighbourhood' },
];

const CODE = `# Sketch in Python: rows are (user, day, amount).
def bursty_users(rows, window, threshold):
    by_day = {}
    for user, day, amount in rows:
        by_day.setdefault(user, {})
        by_day[user][day] = by_day[user].get(day, 0) + amount
    out = []
    for user, days in by_day.items():
        for day in sorted(days):
            total = sum(v for d, v in days.items() if day - window < d <= day)
            if total > threshold:
                out.append(user)
                break
    return sorted(out)
`;

export const template = {
  category: 'SQL',
  pattern: 'Rolling window per row',
  templateName: 'rolling-window-sum',
  title: 'Find bursty behavior',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window length', text: 'Change the number of days in the window.' },
    { name: 'Threshold', text: 'Change the comparison when the threshold is a ratio instead of a total.' },
  ],
  patterns: [
    { name: 'Range frame', text: 'Each row sums the rows whose day falls in its window.' },
    { name: 'Group first', text: 'Aggregate per user and day before the rolling check.' },
  ],
};
