// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a group-by per student and subject that compares the earliest and latest values.

const SIMILAR = [
  { number: 1193, title: 'Monthly Transactions I', relation: 'similar_to', pattern: 'group rows by a period key and aggregate each group' },
  { number: 620, title: 'Not Boring Movies', relation: 'similar_to', pattern: 'filter rows by a condition, then order the result' },
];

const CODE = `def improved_students(rows):
    # rows: (student, subject, date, score)
    groups = {}
    for student, subject, date, score in rows:
        groups.setdefault((student, subject), []).append((date, score))
    result = []
    for (student, subject), items in groups.items():
        if len(items) < 2:
            continue
        items.sort()                        # earliest date first
        first, last = items[0][1], items[-1][1]
        if last > first:
            result.append((student, subject, first, last))
    return sorted(result)
`;

export const template = {
  category: 'Database',
  pattern: 'Group, then compare first and last',
  templateName: 'group-first-last-compare',
  title: 'Keep groups whose latest value beats the earliest',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group key', text: 'Change the grouping columns to match the entity and category in the rule.' },
    { name: 'Comparison', text: 'Change the strict comparison to match improvement, drop, or equality rules.' },
    { name: 'Output order', text: 'Change the final sort to match the required column order.' },
  ],
  patterns: [
    { name: 'Group then filter', text: 'Build the groups first, then keep only the groups that pass the test.' },
    { name: 'Earliest and latest', text: 'Sorting by date gives the first and last value without a second scan.' },
  ],
};
