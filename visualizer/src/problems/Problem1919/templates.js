// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Join on friendship and daily shared songs.
const CODE = "import pandas as pd\n\ndef leetcodify_similar_friends(listens, friendship):\n    daily = listens[[\"user_id\", \"day\", \"song_id\"]].drop_duplicates()\n    m = daily.merge(daily, on=[\"day\", \"song_id\"], suffixes=(\"\", \"_o\"))\n    m = m[m[\"user_id\"] < m[\"user_id_o\"]]\n    shared = m.groupby([\"user_id\", \"user_id_o\", \"day\"])[\"song_id\"].nunique().reset_index(name=\"common_songs\")\n    qualifying = shared[shared[\"common_songs\"] >= 3][[\"user_id\", \"user_id_o\"]].drop_duplicates()\n    low = friendship[[\"user1_id\", \"user2_id\"]].min(axis=1)\n    high = friendship[[\"user1_id\", \"user2_id\"]].max(axis=1)\n    friends = pd.DataFrame({\"user1_id\": low, \"user2_id\": high}).drop_duplicates()\n    qualifying = qualifying.rename(columns={\"user_id\": \"user1_id\", \"user_id_o\": \"user2_id\"})\n    result = friends.merge(qualifying, on=[\"user1_id\", \"user2_id\"])\n    return result.sort_values([\"user1_id\", \"user2_id\"])";

export const template = {
  category: 'Database',
  pattern: 'Join on friendship and daily shared songs',
  templateName: 'leetcodify-similar-friends',
  title: 'Leetcodify Similar Friends',
  similarProblems: [
    { number: 1917, title: 'Leetcodify Friends Recommendations', relation: 'similar_to', pattern: 'same-day shared songs, without the friend filter' },
    { number: 1264, title: 'Page Recommendations', relation: 'general_pattern', pattern: 'combine friendship with another table' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Change the number of shared songs.' },
    { name: 'Order of ids', text: 'Order each pair smaller id first to avoid duplicates.' },
    { name: 'Non-friends', text: 'Use anti-join to list non-friends instead.' },
  ],
  patterns: [
    { name: 'Shared songs per pair and day', text: 'Join listens on day and song.' },
    { name: 'Distinct songs', text: 'Count each song once per day.' },
    { name: 'Friend check', text: 'Keep only pairs that are in the friendship table.' },
  ],
};
