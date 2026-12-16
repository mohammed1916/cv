// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Window with one allowed break.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1004, title: "Max Consecutive Ones III", relation: 'similar_to', pattern: "a window with a limited number of zeros" },
  { number: 424, title: "Longest Repeating Character Replacement", relation: 'similar_to', pattern: "a window with a limited number of changes" },
];

export const template = {
  category: "Sliding window",
  pattern: "Window with one allowed break",
  templateName: "one-zero-window",
  title: "Longest Subarray of 1's After Deleting One Element",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More breaks", text: "Allow k zeros by changing the limit." },
    { name: "No deletion", text: "Drop the final minus one when no delete is forced." },
  ],
  patterns: [
    { name: "Zero count", text: "Track how many zeros are in the window." },
    { name: "Shrink on excess", text: "Move the left end when the limit is passed." },
  ],
};
