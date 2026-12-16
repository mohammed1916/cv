import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Math",
  pattern: "Walk from each node counting primes",
  templateName: "count-valid-paths-in-a-tree",
  title: "Count Valid Paths in a Tree",
  similarProblems: [
    { number: 204, title: "Count Primes", relation: "prerequisite", pattern: "sieve to mark which numbers are prime" },
    { number: 2246, title: "Longest Path With Different Adjacent Characters", relation: "similar_to", pattern: "combine child results along tree paths" },
  ],
  code: python,
  commonChanges: [
    { name: "Other node test", text: "Replace the prime test with another per-node flag; the walk counts nodes with that flag on each path." },
    { name: "Exactly one rule", text: "Counting paths with at most one prime means also adding the paths with zero primes." },
  ],
  patterns: [
    { name: "Walk from each node counting primes", text: "From each start, walk outward while tracking how many prime-labeled nodes are on the path." },
    { name: "Sieve first", text: "Mark primes up to n once so each node test is a lookup." },
    { name: "Walk from components", text: "Group non-prime nodes into components, then combine them through each prime node by counts." },
  ],
};
