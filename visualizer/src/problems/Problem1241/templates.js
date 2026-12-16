// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Database",
  pattern: "Self join with counting",
  templateName: "problem1241-main",
  title: "Number of Comments per Post",
  similarProblems: [
    {
      "number": 1633,
      "title": "Percentage of Users Attended a Contest",
      "relation": "similar_to",
      "pattern": "group and count"
    },
    {
      "number": 1280,
      "title": "Students and Examinations",
      "relation": "similar_to",
      "pattern": "count including zero"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Keep zero counts", text: "A left join keeps rows with no matches so their count is zero." },
    { name: "Dedupe first", text: "Use distinct on the child ids so repeated rows are not counted twice." },
  ],
  patterns: [
    { name: "Self join", text: "The same table plays the post and the comment roles." },
    { name: "Count distinct", text: "Count distinct child ids per post." },
  ],
};
