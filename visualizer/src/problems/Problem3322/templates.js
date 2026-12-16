// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 178, title: "Rank Scores", relation: "similar_to", pattern: "rank rows by a score" },
  { number: 1212, title: "Team Scores in Football Tournament", relation: "similar_to", pattern: "points from wins and draws" },
];

export const template = {
  category: "SQL",
  pattern: "Rank by points then goal difference then name",
  templateName: "table-rank-with-tiebreak",
  title: 'Premier League Table Ranking III',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Shared rank", text: "Give equal teams the same rank with RANK instead of a running position." },
    { name: "Points rule", text: "Change the points per win and draw to the statement." },
    { name: "Per season", text: "Restart the ranking for each season." },
  ],
  patterns: [
    { name: "Compute points", text: "Points are three times wins plus draws." },
    { name: "Sort then number", text: "Sort by points, goal difference, then name; number rows from one in each season." },
  ],
};
