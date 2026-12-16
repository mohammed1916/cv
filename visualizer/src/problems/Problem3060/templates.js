// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the ordered neighbour pairing: sort each user's events, then pair a start with the next end inside the bounds.

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'compare each row with a neighbour in sorted order' },
];

const CODE = `# Sketch in Python: events are (user, time, kind) with kind "start" or "end".
def activities_in_bounds(events, lo, hi):
    by_user = {}
    for user, t, kind in sorted(events, key=lambda e: (e[0], e[1])):
        by_user.setdefault(user, []).append((t, kind))
    out = {}
    for user, seq in by_user.items():
        count = 0
        for (t1, k1), (t2, k2) in zip(seq, seq[1:]):
            if k1 == "start" and k2 == "end" and lo <= t1 and t2 <= hi:
                count += 1
        out[user] = count
    return out
`;

export const template = {
  category: 'SQL',
  pattern: 'Neighbour rows in sorted order',
  templateName: 'neighbour-pair-bounds',
  title: 'User activities within time bounds',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pairing rule', text: 'Change the pair definition when a start and end are not adjacent rows.' },
    { name: 'Bounds', text: 'Change the inclusive or exclusive time limits to the statement.' },
  ],
  patterns: [
    { name: 'Sort within group', text: 'Ordering each user first makes neighbours meaningful.' },
    { name: 'Adjacent pairs', text: 'A window of two rows checks one pair at a time.' },
  ],
};
