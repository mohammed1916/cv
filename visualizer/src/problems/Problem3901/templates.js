import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Smallest subset size per GCD",
  templateName: "good-subsequence-queries",
  title: "Good Subsequence Queries",
  similarProblems: [
    { number: 1979, title: "Find Greatest Common Divisor of Array", relation: "similar_to", pattern: "compute a GCD" },
    { number: 2447, title: "Number of Subarrays With GCD Equal to K", relation: "similar_to", pattern: "track GCD values as elements are added" },
    { number: 1250, title: "Check If It Is a Good Array", relation: "similar_to", pattern: "a subset whose GCD reaches one" },
  ],
  code: python,
  commonChanges: [
    { name: "Subarray instead of subsequence", text: "Restrict the DP to windows and track GCDs of windows ending at each index." },
    { name: "Different target", text: "Change p and the multiples filter to the statement target." },
    { name: "Faster updates", text: "Keep per-index tables and update only the changed position for large inputs." },
  ],
  patterns: [
    { name: "Divisible by p", text: "Only multiples of p can take part in a subsequence with GCD p." },
    { name: "Best size per GCD", text: "Keep the smallest subset size for each GCD reached; adding x merges it with every stored GCD." },
  ],
};
