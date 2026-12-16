// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1264, title: "Page Recommendations", relation: "similar_to", pattern: "join friends to visited pages and filter" },
  { number: 1393, title: "Capital Gain/Loss", relation: "general_pattern", pattern: "group by key and aggregate" },
];

const CODE = "SELECT f.user1_id AS user_id, p.page_id, COUNT(*) AS count\nFROM Friendship AS f\nJOIN Likes AS p ON p.user_id = f.user2_id\nLEFT JOIN Likes AS mine\n  ON mine.user_id = f.user1_id AND mine.page_id = p.page_id\nWHERE mine.page_id IS NULL\nGROUP BY f.user1_id, p.page_id\n";

export const template = {
  category: "Database",
  pattern: "Pair friends by page visits",
  templateName: "self-join-pair-friends",
  title: "Page Recommendations II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Two directions", text: "A friendship must be read in both ways." },
    { name: "Already liked", text: "A page the user already has is excluded by a left join." },
    { name: "Count per page", text: "Each friend who likes a page adds one." },
  ],
  patterns: [
    { name: "Join for candidates", text: "Friends supply candidate pages." },
    { name: "Anti join for exclusion", text: "Pages already liked are removed." },
    { name: "Group for output", text: "Counts are taken after filtering." },
  ],
};
