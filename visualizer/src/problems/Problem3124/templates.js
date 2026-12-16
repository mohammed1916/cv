// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `# Sketch in Python: calls are (user, time) pairs with a state per call.
def longest_run_per_user(calls):
    by_user = {}
    for user, t in sorted(calls):
        by_user.setdefault(user, []).append(t)
    out = {}
    for user, times in by_user.items():
        best = run = 1
        for a, b in zip(times, times[1:]):
            run = run + 1 if b - a <= 1 else 1
            best = max(best, run)
        out[user] = best
    return out
`;

export const template = {
  category: 'SQL',
  pattern: 'Longest run per group',
  templateName: 'group-longest-run',
  title: 'Find longest calls',
  similarProblems: [
    { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'rank rows inside each group' },
    { number: 184, title: 'Department Highest Salary', relation: 'similar_to', pattern: 'group maximum per department' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Rank rule', text: 'Use DENSE_RANK or ROW_NUMBER to change how ties are shown.' },
    { name: 'Format', text: 'Change the time display from HH:MM:SS to minutes.' },
  ],
  patterns: [
    { name: 'Join the contact', text: 'Join each call with the contact for the first name.' },
    { name: 'Rank per type', text: 'Rank calls by duration in each type and keep ranks one to three.' },
  ],
};
