import { python } from './algorithm';

export const template = {
  category: "Interval",
  pattern: "Count pairs by subtracting disjoint ones",
  templateName: "number-of-intersecting-interval-pairs-ii",
  title: "Number of Intersecting Interval Pairs II",
  similarProblems: [
    { number: 253, title: "Meeting Rooms II", relation: "similar_to", pattern: "overlap counting with sorted start times" },
    { number: 986, title: "Interval List Intersections", relation: "similar_to", pattern: "test whether two intervals intersect" },
  ],
  code: python,
  commonChanges: [
    { name: "Open or closed ends", text: "Here touching ends intersect. For open ends, use bisect_left so touching intervals count as disjoint." },
    { name: "Count one by one", text: "The brute force checks every pair; sorting plus binary search cuts it to n log n." },
    { name: "Strictly nested", text: "For nesting only, sort by start and use a Fenwick tree over the ends." },
  ],
  patterns: [
    { name: "Complement count", text: "Count all pairs, then subtract the pairs that do not touch." },
    { name: "Sorted starts", text: "Sort the starts once, and for each end count the starts after it with binary search." },
    { name: "Single interval", text: "One interval has no pair, so the answer is 0." },
  ],
};
