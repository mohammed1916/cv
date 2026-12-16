// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Each peak owns a ground interval; a mountain is hidden when another interval contains its own, identical peaks included.',
  templateName: 'finding-the-number-of-visible-mountains',
  title: 'Finding the Number of Visible Mountains',
  similarProblems: [
    { number: 1288, title: "Remove Covered Intervals", relation: "similar_to", pattern: "an interval is covered when another contains it" },
    { number: 435, title: "Non-overlapping Intervals", relation: "similar_to", pattern: "sort intervals by endpoints to compare neighbours" },
  ],
  code: python,
  commonChanges: [
    { name: "Identical peaks", text: "Two identical peaks hide each other, so neither counts as visible." },
    { name: "Strict cover", text: "Use strict versus non-strict comparison to decide whether touching endpoints hide a peak." },
  ],
  patterns: [
    { name: "Intervals from peaks", text: "A peak at x with height y covers the ground from x minus y to x plus y." },
    { name: "Sort and sweep", text: "Sort by start then by larger end, and track the largest end seen so far." },
  ],
};
