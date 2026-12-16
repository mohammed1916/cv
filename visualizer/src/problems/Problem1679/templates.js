// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Sort then converge.
import { python } from './algorithm';

const SIMILAR = [
  { number: 167, title: "Two Sum II - Input Array Is Sorted", relation: 'similar_to', pattern: "two pointers on a sorted array" },
  { number: 15, title: "3Sum", relation: 'similar_to', pattern: "sort then pointers" },
];

export const template = {
  category: "Two Pointers",
  pattern: "Sort then converge",
  templateName: 'problem1679-main',
  title: "Max Number of K-Sum Pairs",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Counter variant", text: "Use a hash map counter to avoid sorting." },
    { name: "Target", text: "Change k for a different sum." },
  ],
  patterns: [
    { name: "Move the smaller side", text: "If the sum is low advance left; high retreat right." },
    { name: "Use once", text: "Move both on a match." },
  ],
};
