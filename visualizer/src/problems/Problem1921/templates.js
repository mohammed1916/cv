// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Sort arrival times.
import { python } from './algorithm';

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "sort then greedy" },
  { number: 435, title: "Non-overlapping Intervals", relation: 'similar_to', pattern: "sort then greedy" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort arrival times",
  templateName: 'problem1921-main',
  title: "Eliminate Maximum Number of Monsters",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Arrival", text: "Ceil of dist over speed." },
    { name: "Weapon", text: "Cooldown." },
  ],
  patterns: [
    { name: "Earliest first", text: "Shoot the soonest." },
    { name: "Time check", text: "Index must be less than arrival." },
  ],
};
