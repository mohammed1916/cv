// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Group maximum then a rate per group.
const CODE = `def taxed(rows):
    top = {}
    for c, _, _, s in rows:
        top[c] = max(top.get(c, 0), s)
    out = []
    for c, eid, name, s in rows:
        rate = rate_for(top[c])
        out.append((eid, name, round(s - s * rate / 100)))
    return out
`;

export const template = {
  category: 'Grouping',
  pattern: 'Group maximum then a rate per group',
  templateName: 'group-max-rate',
  title: 'Group maximum then apply a rate',
  similarProblems: [
    { number: 184, title: 'Department Highest Salary', relation: 'similar_to', pattern: 'a group maximum decides which rows are kept or treated' },
    { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank inside each group using the group values' },
  ],
  code: CODE,
  commonChanges: [
  {
    "name": "Rate bands",
    "text": "Change the thresholds and percentages in the rate function."
  },
  {
    "name": "Group key",
    "text": "Group by another column such as department instead of company."
  },
  {
    "name": "Rounding",
    "text": "Choose floor, round or keep decimals as the statement asks."
  }
],
  patterns: [
  {
    "name": "Two passes",
    "text": "The first pass finds each group's maximum; the second pass applies the group's result to each row."
  },
  {
    "name": "Decide by group",
    "text": "One value per group sets the rule for every row in that group."
  },
  {
    "name": "Rounding last",
    "text": "Apply the rate first and round at the end, so the rounding error stays small."
  }
],
};
