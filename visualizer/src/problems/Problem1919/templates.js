// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "import pandas as pd\n\ndef leetcodify_similar_friends(listens, friendship):\n    daily = listens[[\"user_id\", \"day\", \"song_id\"]].drop_duplicates()\n    m = daily.merge(daily, on=[\"day\", \"song_id\"], suffixes=(\"\", \"_o\"))\n    m = m[m[\"user_id\"] < m[\"user_id_o\"]]\n    shared = m.groupby([\"user_id\", \"user_id_o\", \"day\"])[\"song_id\"].nunique().reset_index(name=\"common_songs\")\n    qualifying = shared[shared[\"common_songs\"] >= 3][[\"user_id\", \"user_id_o\"]].drop_duplicates()\n    low = friendship[[\"user1_id\", \"user2_id\"]].min(axis=1)\n    high = friendship[[\"user1_id\", \"user2_id\"]].max(axis=1)\n    friends = pd.DataFrame({\"user1_id\": low, \"user2_id\": high}).drop_duplicates()\n    qualifying = qualifying.rename(columns={\"user_id\": \"user1_id\", \"user_id_o\": \"user2_id\"})\n    result = friends.merge(qualifying, on=[\"user1_id\", \"user2_id\"])\n    return result.sort_values([\"user1_id\", \"user2_id\"])";

export const template = {
  category: "Database",
  pattern: "Database + Join",
  templateName: "leetcodify-similar-friends",
  title: "Leetcodify Similar Friends",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "teaching model, not the official statement: return existing friend pairs that share at least three distinct songs listened to on the same day, in canonical user order. Difficulty label provisional." }],
};
