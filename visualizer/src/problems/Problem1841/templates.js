// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sides then aggregate. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "rank within a group" },
  { number: 597, title: "Friend Requests I: Overall Acceptance Rate", relation: "similar_to", pattern: "aggregate per user then divide" },
  { number: 1407, title: "Top Travellers", relation: "similar_to", pattern: "sum per user with a tie-break" },
];

const CODE = "def league_statistics(teams, matches):\n    home = matches.rename(columns={\"home_team_id\": \"team_id\", \"home_team_goals\": \"scored\", \"away_team_goals\": \"conceded\"})\n    away = matches.rename(columns={\"away_team_id\": \"team_id\", \"away_team_goals\": \"scored\", \"home_team_goals\": \"conceded\"})\n    sides = pd.concat([home, away])\n    sides[\"pts\"] = np.select([sides[\"scored\"] > sides[\"conceded\"], sides[\"scored\"] == sides[\"conceded\"]], [3, 1], 0)\n    totals = sides.groupby(\"team_id\").agg(matches_played=(\"pts\", \"size\"), points=(\"pts\", \"sum\"),\n                                          goals_for=(\"scored\", \"sum\"), goals_against=(\"conceded\", \"sum\"))\n    out = teams.merge(totals, on=\"team_id\", how=\"left\").fillna(0)\n    out[\"goal_diff\"] = out[\"goals_for\"] - out[\"goals_against\"]\n    return out.sort_values([\"points\", \"goal_diff\", \"team_name\"], ascending=[False, False, True])\n";

export const template = {
  category: "Database",
  pattern: "Sides then aggregate",
  templateName: "sides-then-aggregate",
  title: "League Statistics",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Home and away", text: "Each match creates one row per team, so the table is doubled." },
    { name: "Points rule", text: "A win gives 3 points, a draw 1, and a loss 0." },
    { name: "Tie-break", text: "Equal points are ordered by goal difference, then name." },
  ],
  patterns: [
    { name: "Reshape first", text: "Make one row per team per match before grouping." },
    { name: "Group once", text: "Sum points and goals per team in a single grouping." },
    { name: "Keep unplayed teams", text: "A left join keeps teams with no matches at zero." },
  ],
};
