// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def all_matches(teams):\n    pairs = teams.merge(teams, how=\"cross\")\n    pairs = pairs[pairs[\"team_name_x\"] != pairs[\"team_name_y\"]]\n    pairs = pairs.rename(columns={\"team_name_x\": \"home_team\", \"team_name_y\": \"away_team\"})\n    return pairs.sort_values([\"home_team\", \"away_team\"]).to_dict(\"records\")";

export const template = {
  category: "Database",
  pattern: "Self join for all ordered pairs",
  templateName: "all-the-matches-of-the-league",
  title: "All the Matches of the League",
  similarProblems: [
    { number: 1280, title: "Students and Examinations", relation: "similar_to", pattern: "cross join to list every combination" },
    { number: 175, title: "Combine Two Tables", relation: "similar_to", pattern: "joins between two tables" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Both directions", text: "A self join with team name not equal to itself gives each ordered pair, so home and away both appear." },
    { name: "Single direction", text: "Use a less-than comparison to list each pair once." },
  ],
  patterns: [
    { name: "Cross join", text: "Pair every team with every other team, then remove the pair with itself." },
    { name: "Ordered pairs", text: "Each ordered pair is a different match, so none are deduplicated." },
  ],
};
