// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Range of days.
import { python } from './algorithm';

const SIMILAR = [
  { number: 303, title: "Range Sum Query - Immutable", relation: 'similar_to', pattern: "prefix sums" },
  { number: 1480, title: "Running Sum of 1d Array", relation: 'similar_to', pattern: "prefix sums" },
];

export const template = {
  category: "Prefix Sum",
  pattern: "Range of days",
  templateName: 'problem1744-main',
  title: "Can You Eat Your Favorite Candy on Your Favorite Day?",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cap", text: "Change the daily cap." },
    { name: "Query", text: "Check a day interval." },
  ],
  patterns: [
    { name: "Earliest day", text: "Candies before divided by cap." },
    { name: "Latest day", text: "Candies through the type." },
  ],
};
