import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Count windows by the one peak",
  templateName: "one-peak-window",
  title: "Valid subarrays with exactly one peak",
  similarProblems: [
    { number: 162, title: "Find Peak Element", relation: "similar_to", pattern: "identify local maxima in an array" },
    { number: 845, title: "Longest Mountain in Array", relation: "similar_to", pattern: "reason about peaks and the stretches around them" },
  ],
  code: python,
  commonChanges: [
    { name: "At most one peak", text: "Count windows with zero or one peak by also adding the peak-free windows." },
    { name: "No distance limit", text: "Drop k and let the window grow to the neighbouring peaks." },
    { name: "Valleys", text: "Use local minima instead of peaks with the inequality flipped." },
  ],
  patterns: [
    { name: "Peaks bound the choices", text: "For each peak, the window can extend left up to the previous peak and right up to the next one, and at most k from the peak." },
    { name: "Multiply the choices", text: "Left choices times right choices counts the windows for one peak." },
  ],
};
