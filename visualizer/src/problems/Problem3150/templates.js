// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import re

const SIMILAR = [
  { number: 1683, title: "Invalid Tweets", relation: "similar_to", pattern: "row filter on text length" },
  { number: 1517, title: "Find Users With Valid E-Mails", relation: "similar_to", pattern: "row filter on a text rule" },
  { number: 1527, title: "Patients With a Condition", relation: "similar_to", pattern: "row filter on a text pattern" },
];

const CODE = `def invalid_tweets(tweets):
    bad = []
    for row in tweets:
        text = row["content"]
        too_long = len(text) > 140
        too_many_tags = text.count("#") > 3
        too_many_mentions = text.count("@") > 3
        if too_long or too_many_tags or too_many_mentions:
            bad.append(row["tweet_id"])
    return sorted(bad)
`;

export const template = {
  category: 'SQL',
  pattern: 'Filter rows by a text rule',
  templateName: 'filter-text-rule',
  title: 'Invalid tweets II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Another mark", text: "Count a different character the same way: text length minus length after removing it." },
    { name: "Limits", text: "Change the length, hashtag or mention limits to the values in the statement." },
    { name: "Order", text: "Sort by another column, or return the whole row instead of only the id." },
  ],
  patterns: [
    { name: "Count by replace", text: "Occurrences of a character equal the length minus the length after deleting it." },
    { name: "Any rule fails", text: "A tweet is invalid when at least one of the three rules is broken, so combine them with OR." },
    { name: "Sorted ids", text: "Output only the ids, ordered ascending." },
  ],
};
