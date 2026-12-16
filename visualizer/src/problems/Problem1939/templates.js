// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort each user's request times and compare neighbours.
import { python } from './algorithm';

const SIMILAR = [
  { number: 180, title: "Consecutive Numbers", relation: 'similar_to', pattern: "compares neighbouring rows" },
  { number: 1934, title: "Confirmation Rate", relation: 'similar_to', pattern: "groups confirmation rows per user" },
];

export const template = {
  category: "Sorting and grouping",
  pattern: "Group rows and compare neighbouring times",
  templateName: "group-sort-gap",
  title: "Users with requests close together",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Time limit", text: "Change the allowed gap to hours or minutes by changing the comparison constant." },
    { name: "Which status", text: "Filter on one status before comparing the neighbours." },
  ],
  patterns: [
    { name: "Sort by time", text: "After sorting, only adjacent requests can be the closest pair." },
    { name: "Group by user", text: "Handle each user separately." },
  ],
};
