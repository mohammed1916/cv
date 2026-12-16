// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort and deduplicate, then slide a window.
import { python } from './algorithm';

const SIMILAR = [
  { number: 128, title: "Longest Consecutive Sequence", relation: 'similar_to', pattern: "consecutive runs" },
  { number: 1004, title: "Max Consecutive Ones III", relation: 'similar_to', pattern: "window with limited changes" },
];

export const template = {
  category: "Sliding window",
  pattern: "Window over sorted values",
  templateName: "sorted-window-fit",
  title: "Make array continuous",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different size", text: "Change the target length." },
    { name: "Sorted input", text: "Skip the sort." },
  ],
  patterns: [
    { name: "Dedupe first", text: "Duplicates must be changed anyway." },
    { name: "Fit window", text: "Count values inside the range." },
  ],
};
