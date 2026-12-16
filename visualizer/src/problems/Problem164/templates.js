// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 220, title: "Contains Duplicate III", relation: "similar_to", pattern: "bucket values by range" },
  { number: 347, title: "Top K Frequent Elements", relation: "similar_to", pattern: "bucket sort by count" },
  { number: 274, title: "H-Index", relation: "similar_to", pattern: "counting buckets" },
];

export const template = {
  category: "Bucketing",
  pattern: "Pigeonhole buckets",
  templateName: "bucket-max-gap",
  title: "Maximum Gap",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Bucket width", text: "Use the range divided by n minus one as the width." },
    { name: "Plain sort", text: "Sorting first gives the same answer in slower time." },
  ],
  patterns: [
    { name: "Pigeonhole", text: "With n values and n minus one gaps the best gap is at least the average." },
    { name: "Min and max per bucket", text: "Store only the smallest and largest value of each bucket." },
  ],
};
