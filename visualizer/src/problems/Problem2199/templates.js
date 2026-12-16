// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "import re\n\ndef topics_per_post(keywords, posts):\n    topics_by_word = {}\n    for row in keywords:\n        topics_by_word.setdefault(row[\"word\"].lower(), set()).add(row[\"topic_id\"])\n    result = []\n    for post in posts:\n        words = set(re.findall(r\"[a-z0-9]+\", post[\"content\"].lower()))\n        topics = sorted(set().union(*(topics_by_word.get(w, set()) for w in words)))\n        result.append({\"post_id\": post[\"post_id\"], \"topics\": \",\".join(topics) or \"Ambiguous!\"})\n    return sorted(result, key=lambda row: row[\"post_id\"])";

export const template = {
  category: "Database",
  pattern: "Keyword match, grouped per post",
  templateName: "finding-the-topic-of-each-post",
  title: "Finding the Topic of Each Post",
  similarProblems: [
    { number: 1527, title: "Patients With a Condition", relation: "similar_to", pattern: "match a word as its own token, not as part of a longer word" },
    { number: 1517, title: "Find Users With Valid E-Mails", relation: "similar_to", pattern: "pattern-based filtering of text columns" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Word boundary", text: "Match a keyword only when it is a whole word, by padding the text with spaces or using a boundary pattern." },
    { name: "No match label", text: "Use a fallback label for posts that match no topic, and join all matching topics for posts that match several." },
  ],
  patterns: [
    { name: "Join then group", text: "Join posts to keyword rows on the match condition, then group by post to collect the topics." },
    { name: "Left join for empty", text: "A left join keeps posts with no matching topic so they can be labelled." },
  ],
};
