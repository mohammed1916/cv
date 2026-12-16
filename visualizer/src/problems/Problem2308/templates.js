// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: number users inside each gender, then read the groups round-robin.

const SIMILAR = [
  { number: 1667, title: "Fix Names in a Table", relation: "general_pattern", pattern: "reshape a column" },
  { number: 1084, title: "Sales Analysis III", relation: "general_pattern", pattern: "filter rows by a group rule" },
  { number: 1270, title: "All People Report to the Given Manager", relation: "general_pattern", pattern: "rank within a lookup" },
];

const CODE = `def arrange_by_gender(users):
    users = users.sort_values("user_id").copy()
    users["rank"] = users.groupby("gender").cumcount() + 1
    order = {"female": 0, "male": 1, "other": 2}
    users["g"] = users["gender"].map(order)
    return users.sort_values(["rank", "g"])[["user_id", "gender"]]
`;

export const template = {
  category: "Database",
  pattern: "Number within groups and interleave",
  templateName: "interleave-by-group-sql",
  title: "Arrange users by gender in rounds",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Group order", text: "Change the gender order when the statement lists another one." },
    { name: "Rounds", text: "Change the round logic when groups must alternate differently." },
    { name: "Tie rule", text: "Sort by id inside each round." },
  ],
  patterns: [
    { name: "Number in group", text: "A per-group counter gives each row its place in its group." },
    { name: "Round robin", text: "Sorting by place and then group reads the groups in turn." },
    { name: "Stable ids", text: "Sorting by id first keeps results repeatable." },
  ],
};
