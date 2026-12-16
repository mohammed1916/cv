import { python as SOLUTION } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Array',
  pattern: 'Sliding window counting',
  templateName: 'approach-sliding-window-counting',
  title: 'Count Subarrays Where Max Element Appears at Least K Times',
  similarProblems: [
    { number: 1248, title: "Count Number of Nice Subarrays", relation: "similar_to", pattern: "count subarrays by a sliding window of counted items" },
    { number: 713, title: "Subarray Product Less Than K", relation: "similar_to", pattern: "count windows by a growing right end" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Other element", text: "Count where the minimum appears k times by tracking the minimum instead." },
    { name: "Exactly k", text: "For exactly k times, subtract the count of at least k + 1 from at least k." },
  ],
  patterns: [
    { name: "Find the max", text: "First find the maximum value once; the window only counts that value." },
    { name: "Add all starts", text: "Once the window holds k maxima, every earlier start also works, so add left + 1 or the right count." },
  ],
};
