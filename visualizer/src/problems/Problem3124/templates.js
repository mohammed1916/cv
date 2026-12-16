// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grouped longest run: sort each user's calls by time and track the longest consecutive streak.

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compare consecutive rows in order' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap rule', text: 'Change the allowed gap between consecutive events.' },
    { name: 'Output', text: 'Return the run start or end instead of its length when asked.' },
  ],
  patterns: [
    { name: 'Sort then scan', text: 'Order each group first, then scan neighbours.' },
    { name: 'Reset on break', text: 'A broken link starts a new run at one.' },
  ],
};
