// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 706, title: "Design HashMap", relation: 'similar_to', pattern: "same buckets but each entry stores a value" },
  { number: 380, title: "Insert Delete GetRandom O(1)", relation: 'similar_to', pattern: "set operations with a constant-time goal" },
  { number: 217, title: "Contains Duplicate", relation: 'similar_to', pattern: "use set membership to detect repeats" },
];

export const template = {
  category: "Design",
  pattern: "Chained hash buckets",
  templateName: "design-hashset",
  title: "Design HashSet",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Bucket count", text: "A larger bucket count shortens chains; the key mod rule stays the same." },
    { name: "Stored entry", text: "Store only keys for a set, or key and value pairs for a map." },
  ],
  patterns: [
    { name: "Hash then scan", text: "The hash picks one bucket, and only that short chain is scanned." },
    { name: "No duplicates", text: "Check the chain before adding so every key appears once." },
  ],
};
