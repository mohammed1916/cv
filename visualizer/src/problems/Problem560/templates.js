// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Prefix sums and hashing",
  pattern: "Prefix sum frequency map",
  templateName: "prefix-sum-frequency-map",
  title: "Subarray Sum Equals K",
  similarProblems: [
    { number: 523, title: "Continuous Subarray Sum", relation: 'similar_to', pattern: "prefix sum frequency map" },
    { number: 525, title: "Contiguous Array", relation: 'similar_to', pattern: "prefix sum frequency map" },
    { number: 974, title: "Subarray Sums Divisible by K", relation: 'similar_to', pattern: "prefix sum frequency map" },
  ],
  code: python,
  commonChanges: [
    { name: "Condition", text: "Change the lookup to a remainder for divisibility." },
    { name: "Counting vs longest", text: "Store first index for longest, counts for how many." },
  ],
  patterns: [
    { name: "Prefix minus k", text: "A subarray ends here if some earlier prefix equals current minus k." },
    { name: "Seed zero", text: "Initialize the map with prefix zero once." },
  ],
};
