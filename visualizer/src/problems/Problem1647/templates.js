// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Lower duplicate counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 451, title: "Sort Characters By Frequency", relation: 'similar_to', pattern: "count then order by count" },
  { number: 621, title: "Task Scheduler", relation: 'similar_to', pattern: "count based greedy" },
];

export const template = {
  category: "Greedy",
  pattern: "Lower duplicate counts",
  templateName: 'problem1647-main',
  title: "Minimum Deletions to Make Character Frequencies Unique",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Free slot rule", text: "Track the used counts in a set to find a free slot." },
    { name: "Cost", text: "Sum the reductions to give the deletions." },
  ],
  patterns: [
    { name: "Frequency table", text: "Convert letters to counts first." },
    { name: "Go downward", text: "Reduce a duplicate until free or zero." },
  ],
};
