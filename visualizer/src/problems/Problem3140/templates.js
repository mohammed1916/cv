// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: find the longest runs of adjacent free seats and return every seat in the longest run or runs.

const SIMILAR = [
  { number: 603, title: "Consecutive Available Seats", relation: "similar_to", pattern: "gaps and islands over seat numbers" },
  { number: 180, title: "Consecutive Numbers", relation: "similar_to", pattern: "compare each row with its neighbours" },
  { number: 1949, title: "Strong Friendship", relation: "general_pattern", pattern: "group rows with a shared key" },
];

const CODE = `def longest_seat_runs(seats):
    s = seats.sort_values("seat_id").copy()
    s["run"] = (s["free"] != s["free"].shift()).cumsum()
    free = s[s["free"] == 1]
    sizes = free.groupby("run")["seat_id"].agg(["count", "min", "max"])
    best = sizes["count"].max()
    keep = sizes[sizes["count"] == best]
    seats_out = free[free["run"].isin(keep.index)][["seat_id"]]
    return seats_out
`;

export const template = {
  category: "Database",
  pattern: "Gaps and islands in a sequence",
  templateName: "islands-longest-run-sql",
  title: "Consecutive available seats",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Free rule", text: "Change the free test when the seat state is coded differently." },
    { name: "Ties", text: "Return the first run only when asked." },
    { name: "Gap size", text: "Allow small gaps by merging runs with a tolerance." },
  ],
  patterns: [
    { name: "Gaps and islands", text: "A running group id marks each unbroken stretch." },
    { name: "Longest group", text: "Groups are sized and the largest is kept." },
    { name: "Keep every tie", text: "Every seat in a tied run is returned." },
  ],
};
