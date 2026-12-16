// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "SQL aggregation",
  pattern: "Group by with minimum",
  templateName: "group-by-with-minimum",
  title: "Game Play Analysis I",
  similarProblems: [
    { number: 512, title: "Game Play Analysis II", relation: 'similar_to', pattern: "group by with minimum" },
    { number: 550, title: "Game Play Analysis IV", relation: 'similar_to', pattern: "group by with minimum" },
  ],
  code: python,
  commonChanges: [
    { name: "Aggregate", text: "Use a different aggregate such as the maximum or count." },
    { name: "Group key", text: "Group by player to get one row per player." },
  ],
  patterns: [
    { name: "Group by player", text: "Collect all rows of one player together before reducing." },
    { name: "Minimum date", text: "The earliest date is the first login." },
  ],
};
