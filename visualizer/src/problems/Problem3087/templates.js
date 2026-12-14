// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Tag then aggregate",
  templateName: "find-trending-hashtags",
  title: "Find Trending Hashtags",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Tag then aggregate", text: "Take each tweet's first hashtag, keep February rows, count per tag, then sort by count and name." },
  ],
};
