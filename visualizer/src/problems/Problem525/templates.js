// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Prefix sums and hashing",
  pattern: "Balance with first-seen map",
  templateName: "balance-with-first-seen-map",
  title: "Contiguous Array",
  similarProblems: [
    { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "balance with first-seen map" },
    { number: 523, title: "Continuous Subarray Sum", relation: 'similar_to', pattern: "balance with first-seen map" },
  ],
  code: python,
  commonChanges: [
    { name: "Target balance", text: "Change the target sum and the lookup key follows." },
    { name: "Value mapping", text: "Map zero to minus one so equal counts mean a zero sum." },
  ],
  patterns: [
    { name: "First seen index", text: "Record where each balance first appears to get the longest span." },
    { name: "Seed the map", text: "Store balance zero at index minus one before the loop." },
  ],
};
