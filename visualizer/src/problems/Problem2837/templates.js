import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Database",
  pattern: "Database approach",
  templateName: "total-traveled-distance",
  title: "Total Traveled Distance",
  similarProblems: [
    { number: 1407, title: 'Top Travellers', relation: 'similar_to', pattern: 'left join users to rides and sum distance, keeping users with none' },
    { number: 1280, title: 'Students and Examinations', relation: 'similar_to', pattern: 'join so that rows with no matches still appear' },
  ],
  code: python,
  commonChanges: [
    { name: 'Only riders', text: 'Use an inner join to hide users who have taken no rides.' },
    { name: 'Output order', text: 'Change the order to sort by distance first and by id second, or the reverse.' },
  ],
  patterns: [{ name: "Total Traveled Distance", text: "SQL walkthrough: left-join rides onto users so that riders and non-riders both appear, then sum distances. The sample tables are invented for teaching." }],
};
