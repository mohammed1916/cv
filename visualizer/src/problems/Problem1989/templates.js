// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template matches each catcher with the closest free person in reach, taking the smallest eligible index first.

const SIMILAR = [
  { number: 870, title: 'Advantage Shuffle', relation: 'similar_to', pattern: 'greedy matching of sorted values' },
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'greedy pairing with sorted sizes' },
];

const CODE = `from bisect import bisect_left

def catch_maximum_people(team, dist):
    # each catcher takes the nearest uncaught person within the distance
    caught = 0
    people = []
    for i, t in enumerate(team):
        if t == 0:
            people.append(i)
    catchers = [i for i, t in enumerate(team) if t == 1]
    used = [False] * len(team)
    for c in catchers:
        lo = max(c - dist, 0)
        hi = min(c + dist, len(team) - 1)
        for p in range(lo, hi + 1):
            if team[p] == 0 and not used[p]:
                used[p] = True
                caught += 1
                break
    return caught
`;

export const template = {
  category: 'Greedy',
  pattern: 'Nearest free match',
  templateName: 'nearest-free-match',
  title: 'Maximum number of people caught in tag',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Match rule', text: 'Pick the nearest candidate, or the leftmost, depending on the statement.' },
    { name: 'Roles', text: 'Swap the roles of the two groups by changing the marker values.' },
    { name: 'Distance', text: 'Change the reach check when the distance is not symmetric.' },
  ],
  patterns: [
    { name: 'Left to right', text: 'Processing catchers in order keeps each match local.' },
    { name: 'Mark used', text: 'A used flag prevents a person being counted twice.' },
  ],
};
