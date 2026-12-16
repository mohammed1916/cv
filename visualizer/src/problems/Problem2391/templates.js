// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each truck pays the travel up to its last house plus every piece it collects; prefix sums of travel give each drive.

const SIMILAR = [
  { number: 1769, title: "Minimum Number of Operations to Move All Balls to Each Box", relation: "general_pattern", pattern: "prefix sums over positions" },
  { number: 1011, title: "Capacity To Ship Packages Within D Days", relation: "general_pattern", pattern: "a running total per trip" },
  { number: 1423, title: "Maximum Points You Can Obtain from Cards", relation: "general_pattern", pattern: "prefix sums of a sequence" },
];

const CODE = `def garbage_time(garbage, travel):
    total = sum(len(g) for g in garbage)
    road = [0]
    for t in travel:
        road.append(road[-1] + t)
    for kind in "MPG":
        last = -1
        for i, g in enumerate(garbage):
            if kind in g:
                last = i
        if last >= 0:
            total += road[last]
    return total
`;

export const template = {
  category: "Greedy",
  pattern: "Per-type trip costs with prefix sums",
  templateName: "per-type-prefix-trip",
  title: "Minimum time to collect garbage",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Truck count", text: "Add a truck type by adding one more loop over the kinds." },
    { name: "Start house", text: "Add the cost from a different start when the truck does not begin at house 0." },
    { name: "Return trip", text: "Add the way back when the truck must return." },
  ],
  patterns: [
    { name: "Last stop only", text: "A truck only drives as far as its last house." },
    { name: "Prefix roads", text: "Prefix sums give the drive to any house in one lookup." },
    { name: "One piece one minute", text: "Each piece of garbage costs one minute to pick up." },
  ],
};
