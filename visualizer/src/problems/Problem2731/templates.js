// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Robots move one step per second in their fixed directions and bounce apart on collisions; sum the pairwise distances after d seconds.

const SIMILAR = [
  { number: 1620, title: "Coordinate With Maximum Network Quality", relation: "general_pattern", pattern: "sorted positions and a sweep" },
  { number: 2615, title: "Sum of Distances", relation: "similar_to", pattern: "distances from prefix sums" },
  { number: 1288, title: "Remove Covered Intervals", relation: "general_pattern", pattern: "sort then sweep" },
];

const CODE = `def sum_distances(pos, dirs, d):
    final = [p + d if dr == 'R' else p - d for p, dr in zip(pos, dirs)]
    final.sort()
    total = 0
    prefix = 0
    for i, x in enumerate(final):
        total += x * i - prefix
        prefix += x
    return total % (10**9 + 7)
`;

export const template = {
  category: "Sorting",
  pattern: "Sorted positions and prefix sums",
  templateName: "sorted-pairwise-distance",
  title: "Movement of robots",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Distance rule", text: "Change the distance when collisions are counted differently." },
    { name: "Time", text: "Change d for another number of seconds." },
    { name: "Modulus", text: "Keep the modulus from the statement." },
  ],
  patterns: [
    { name: "Bounce equals pass", text: "Bouncing robots swap identities, so positions alone decide the total." },
    { name: "Sort then sum", text: "Sorted positions give each distance from a running total." },
    { name: "Prefix trick", text: "Prefix sums give all pairwise distances in one pass." },
  ],
};
