import { meta } from './meta';
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 220, title: "Contains Duplicate III", relation: "similar_to", pattern: "index gap and value gap tested together" },
    { number: 219, title: "Contains Duplicate II", relation: "similar_to", pattern: "index distance condition" },
    { number: 2903, title: "Find Indices With Index and Value Difference I", relation: "variation_of", pattern: "the same task with a brute-force limit" },
  ],
  code: python,
  commonChanges: [
    { name: "Track indices", text: "Store the index of the extreme, not just the value, so the pair can be returned." },
    { name: "Other rule", text: "If the value gap must be below a limit, the min and max trick no longer works and a sorted set is needed." },
  ],
  patterns: [
    { name: "Delayed window", text: "Only indices at least indexDifference behind the current one may be used, so feed them in one step late." },
    { name: "Min and max only", text: "The farthest values in value are the min and max, so testing those two covers all candidates." },
  ],
};
