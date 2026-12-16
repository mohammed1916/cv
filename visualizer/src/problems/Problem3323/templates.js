// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 56, title: "Merge Intervals", relation: "similar_to", pattern: "merge overlapping ranges into groups" },
  { number: 57, title: "Insert Interval", relation: "similar_to", pattern: "add a range and merge it with its neighbours" },
];

export const template = {
  category: 'Array',
  pattern: 'Sort and sweep',
  templateName: 'problem3323-main',
  title: 'Minimize Connected Groups by Inserting Interval',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Touching", text: "Decide whether ranges that touch end to end count as joined." },
    { name: "Interval length", text: "Change the length of the inserted interval." },
    { name: "Objective", text: "Count groups after the insert, or the number removed, as the statement asks." },
  ],
  patterns: [
    { name: "Merge first", text: "Sort intervals and merge them into groups." },
    { name: "Slide the new one", text: "Try the inserted interval at each gap, counting groups it joins." },
  ],
};
