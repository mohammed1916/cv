// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "import re\n\ndef topics_per_post(keywords, posts):\n    topics_by_word = {}\n    for row in keywords:\n        topics_by_word.setdefault(row[\"word\"].lower(), set()).add(row[\"topic_id\"])\n    result = []\n    for post in posts:\n        words = set(re.findall(r\"[a-z0-9]+\", post[\"content\"].lower()))\n        topics = sorted(set().union(*(topics_by_word.get(w, set()) for w in words)))\n        result.append({\"post_id\": post[\"post_id\"], \"topics\": \",\".join(topics) or \"Ambiguous!\"})\n    return sorted(result, key=lambda row: row[\"post_id\"])";

export const template = {
  category: "Database",
  pattern: "Database",
  templateName: "finding-the-topic-of-each-post",
  title: "Finding the Topic of Each Post",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "SQL walkthrough with invented sample tables. Match each post to the topics whose keywords appear as whole words, and label posts with no match as Ambiguous!." }],
};
