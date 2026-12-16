// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Per-group extremes, then exclusion.
const CODE = `def quiet_students(rows):
    low, high = {}, {}
    for exam, _, score in rows:
        low[exam] = min(low.get(exam, score), score)
        high[exam] = max(high.get(exam, score), score)
    loud = {sid for exam, sid, score in rows if score in (low[exam], high[exam])}
    took = {sid for _, sid, _ in rows}
    return sorted(sid for sid in took if sid not in loud)
`;

export const template = {
  category: 'Grouping',
  pattern: 'Per-group extremes, then exclusion',
  templateName: 'group-extremes-exclude',
  title: 'Group extremes then exclude',
  similarProblems: [
    { number: 184, title: 'Department Highest Salary', relation: 'similar_to', pattern: 'per-group maximum, then keep the rows that match it' },
    { number: 1341, title: 'Movie Rating', relation: 'similar_to', pattern: 'per-group aggregates, then select the winning rows' },
  ],
  code: CODE,
  commonChanges: [
  {
    "name": "Extreme rule",
    "text": "Change the min and max to another per-group rule such as the second largest."
  },
  {
    "name": "Keep instead of drop",
    "text": "Invert the final filter to keep the students who were marked."
  },
  {
    "name": "Missing groups",
    "text": "Only compare inside groups that exist, so an empty group is never read."
  }
],
  patterns: [
  {
    "name": "Two passes",
    "text": "First find each group's extremes, then test every row against them."
  },
  {
    "name": "Set of marked ids",
    "text": "Collect the marked ids once, so the exclusion test is a constant-time lookup."
  },
  {
    "name": "Ties",
    "text": "Equal values both count as extremes, so compare with equality, not with a single winner."
  }
],
};
