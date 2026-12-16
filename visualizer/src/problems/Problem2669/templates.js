// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: count ranking records per artist, then order by count and name.

const SIMILAR = [
  { number: 1141, title: "User Activity for the Past 30 Days I", relation: "general_pattern", pattern: "group and count rows" },
  { number: 1729, title: "Find Followers Count", relation: "general_pattern", pattern: "count rows per key" },
];

const CODE = `def artist_counts(rankings):
    out = (rankings.groupby("artist")
           .size()
           .reset_index(name="occurrences"))
    return out.sort_values(["occurrences", "artist"], ascending=[False, True])
`;

export const template = {
  category: "Database",
  pattern: "Count per artist then sort",
  templateName: "count-then-sort-sql",
  title: "Count artist occurrences on a ranking list",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Filter", text: "Add a where clause before grouping to count only some rows." },
    { name: "Sort order", text: "Change the sort when the statement asks for another order." },
    { name: "Distinct", text: "Count distinct songs when repeats should not count." },
  ],
  patterns: [
    { name: "Count rows", text: "Each ranking record adds one to its artist." },
    { name: "Two-key sort", text: "A count sort breaks ties by name." },
    { name: "Group first", text: "The grouping key decides the output rows." },
  ],
};
