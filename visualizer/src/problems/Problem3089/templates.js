// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 1321, title: 'Restaurant Growth', relation: 'similar_to', pattern: 'rolling window over dates' },
    { number: 579, title: 'Find Cumulative Salary of an Employee', relation: 'similar_to', pattern: 'window total over neighbouring rows' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Window length', text: 'Change the 7 days to another span.' },
    { name: 'Threshold', text: 'Use a different multiple of the average to flag bursts.' },
  ],
  patterns: [
    { name: 'Window per day', text: 'For each date, add posts in the next seven days.' },
    { name: 'Peak versus average', text: 'Keep users whose peak reaches twice their weekly average.' },
  ],
};
