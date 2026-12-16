// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort players and trainers, then let each trainer take the weakest unmatched player they can train.

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: "similar_to", pattern: "sort both sides and match greedily" },
  { number: 881, title: "Boats to Save People", relation: "similar_to", pattern: "two-pointer pairing after sorting" },
  { number: 1029, title: "Two City Scheduling", relation: "general_pattern", pattern: "sort by the difference" },
];

const CODE = `def match_players(players, trainers):
    ps = sorted(players)
    ts = sorted(trainers)
    nxt = 0
    matches = 0
    for t in ts:
        if nxt < len(ps) and ps[nxt] <= t:
            nxt += 1
            matches += 1
    return matches
`;

export const template = {
  category: "Greedy",
  pattern: "Sort and match with two pointers",
  templateName: "sort-and-match-pointer",
  title: "Maximum matching of players with trainers",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Strict rule", text: "Change <= to < when the trainer must be strictly stronger." },
    { name: "Two groups", text: "Pair items from two lists the same way with a different comparison." },
    { name: "Capacity", text: "Allow several players per trainer by counting slots." },
  ],
  patterns: [
    { name: "Sort both", text: "Sorting both lists makes the greedy match safe." },
    { name: "Weakest first", text: "Each trainer takes the weakest player who fits." },
    { name: "One pass", text: "A single pointer through the players finds all matches." },
  ],
};
