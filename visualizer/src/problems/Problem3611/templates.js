// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a self-join on pairs of rows, then a group count compared with a threshold.

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'self-join on neighbouring rows to compare pairs' },
  { number: 184, title: 'Department Highest Salary', relation: 'similar_to', pattern: 'join rows to a grouped value, then filter' },
];

const CODE = `def overbooked_employees(employees, meetings, threshold):
    pairs = []
    for a in meetings:                   # pair each meeting with a later one
        for b in meetings:
            if a["employee_id"] == b["employee_id"] and a["meeting_id"] < b["meeting_id"]:
                if a["start_hour"] < b["end_hour"] and b["start_hour"] < a["end_hour"]:
                    pairs.append(a["employee_id"])
    counts = {}
    for emp in pairs:
        counts[emp] = counts.get(emp, 0) + 1
    return sorted(e["employee_id"] for e in employees if counts.get(e["employee_id"], 0) > threshold)
`;

export const template = {
  category: 'Database',
  pattern: 'Self-join, group count, then filter',
  templateName: 'self-join-overlap-count',
  title: 'Find overbooked employees',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Overlap rule', text: 'Change the overlap condition, for example to count touching meetings as overlaps.' },
    { name: 'Threshold', text: 'Change the comparison to at least, or to a different limit.' },
  ],
  patterns: [
    { name: 'Pair once', text: 'Requiring a smaller id on the first row prevents counting the same pair twice.' },
    { name: 'Group then filter', text: 'Count each person first, then keep only the ones above the threshold.' },
  ],
};
