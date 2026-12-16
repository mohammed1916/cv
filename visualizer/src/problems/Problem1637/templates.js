// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Sort and scan gaps.
import { python } from './algorithm';

const SIMILAR = [
  { number: 164, title: "Maximum Gap", relation: 'similar_to', pattern: "largest gap after sorting" },
  { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "sort then compare neighbours" },
];

export const template = {
  category: "Sorting",
  pattern: "Sort and scan gaps",
  templateName: 'problem1637-main',
  title: "Widest Vertical Area Between Two Points Containing No Points",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Gap measure", text: "Report the gap endpoints rather than the length." },
    { name: "Axis choice", text: "Sort on y to find a horizontal strip." },
  ],
  patterns: [
    { name: "Sort then neighbours", text: "Only adjacent values can form the extreme gap." },
    { name: "Ignore the other axis", text: "Project points onto one line." },
  ],
};
