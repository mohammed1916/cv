// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Two Pointers",
  pattern: "Merge two sorted lists",
  templateName: "problem986-merge-two-sorted-lists",
  title: "Interval List Intersections",
  similarProblems: [
    { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "sorted intervals" },
    { number: 57, title: "Insert Interval", relation: 'similar_to', pattern: "sorted interval insertion" },
  ],
  code: python,
  commonChanges: [
    { name: "Overlap", text: "The overlap is the larger start to the smaller end, kept only if start is not past end." },
    { name: "Advance", text: "Move the pointer whose interval ends first." },
  ],
  patterns: [
    { name: "Two cursors", text: "Keep one pointer in each list." },
    { name: "Advance the earlier end", text: "The interval that finishes first cannot overlap anything later." },
  ],
};
