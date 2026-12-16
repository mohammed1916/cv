// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Sort by value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "sort then match greedily" },
  { number: 1833, title: "Maximum Ice Cream Bars", relation: 'similar_to', pattern: "sort then take until the budget ends" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort by value",
  templateName: 'problem1710-main',
  title: "Maximum Units on a Truck",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Key", text: "Sort by value per item." },
    { name: "Partial", text: "Allow taking part of a group." },
  ],
  patterns: [
    { name: "Best value first", text: "Take the best units first." },
    { name: "Capacity left", text: "Subtract from the capacity." },
  ],
};
