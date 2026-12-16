// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Sort the values and repeatedly pair the smallest with the largest; a set of pair sums counts the distinct averages.',
  templateName: 'number-of-distinct-averages',
  title: 'Number of Distinct Averages',
  similarProblems: [
    { number: 1877, title: "Minimize Maximum Pair Sum in Array", relation: "similar_to", pattern: "pair smallest with largest" },
    { number: 2293, title: "Min Max Game", relation: "similar_to", pattern: "pair elements each round" },
  ],
  code: python,
  commonChanges: [
    { name: "Use sum", text: "Use the sum instead of the average for the same count." },
    { name: "Odd length", text: "Length is even by definition." },
  ],
  patterns: [
    { name: "Sort", text: "Sort the numbers." },
    { name: "Set of sums", text: "Collect each sum in a set." },
  ],
};
