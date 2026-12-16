// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-stage choice: take the earliest finish of one kind, then fit the other kind after it.

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort intervals by end time and keep the earliest finish' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort intervals by start and track the running end' },
];

const CODE = `def earliest_finish(land, water):
    # land and water are lists of (start, duration) rides
    best = float("inf")
    land_end = min((s + d for s, d in land), default=float("inf"))
    for s, d in water:
        # take the water ride first, then the earliest land ride that starts after it ends
        after = s + d
        ride_end = min((max(after, s2) + d2 for s2, d2 in land), default=float("inf"))
        best = min(best, ride_end)
    for s, d in land:
        after = s + d
        ride_end = min((max(after, s2) + d2 for s2, d2 in water), default=float("inf"))
        best = min(best, ride_end)
    return min(best, land_end)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Earliest finish across two kinds',
  templateName: 'two-kind-earliest-finish',
  title: 'Earliest finish time for land and water rides',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ride count', text: 'Extend the pattern to a third kind by adding one more stage.' },
    { name: 'Waiting rule', text: 'Change max(after, start) when the ride must start exactly at its listed time.' },
  ],
  patterns: [
    { name: 'Earliest first', text: 'The earliest finish of the first kind is the best starting point for the second.' },
    { name: 'Wait if needed', text: 'A ride cannot start before the previous one ends, so the start is the later of the two times.' },
  ],
};
