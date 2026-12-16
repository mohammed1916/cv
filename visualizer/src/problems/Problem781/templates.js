// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: group by answer.
import { python } from './algorithm'

const SIMILAR = [
  { number: 169, title: "Majority Element", relation: 'similar_to', pattern: "same group by answer idea" },
  { number: 451, title: "Sort Characters By Frequency", relation: 'similar_to', pattern: "same group by answer idea" },
];

export const template = {
  category: "Greedy",
  pattern: "Group by answer",
  templateName: "answer-group-count",
  title: "Rabbits in Forest",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Group size", text: "Answer a means a plus one rabbits per colour." },
    { name: "Count rounding", text: "Use ceiling of count over group size." },
  ],
  patterns: [
    { name: "Count answers", text: "Tally each distinct answer." },
    { name: "Rounded groups", text: "Each group is full or partial." },
  ],
};
