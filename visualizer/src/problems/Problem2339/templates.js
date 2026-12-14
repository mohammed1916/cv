// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def all_matches(teams):\n    pairs = teams.merge(teams, how=\"cross\")\n    pairs = pairs[pairs[\"team_name_x\"] != pairs[\"team_name_y\"]]\n    pairs = pairs.rename(columns={\"team_name_x\": \"home_team\", \"team_name_y\": \"away_team\"})\n    return pairs.sort_values([\"home_team\", \"away_team\"]).to_dict(\"records\")";

export const template = {
  category: "Database",
  pattern: "Database",
  templateName: "all-the-matches-of-the-league",
  title: "All the Matches of the League",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "SQL walkthrough with invented sample tables. Pair every team with every other team once in each hosting direction, never with itself." }],
};
