import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Combinatorial ranking of bit positions",
  templateName: "find-nth-smallest-integer-with-k-one-bits",
  title: "Find Nth Smallest Integer With K One Bits",
  similarProblems: [
    { number: 60, title: "Permutation Sequence", relation: "similar_to", pattern: "build the kth item by counting how many come before each choice" },
    { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "work with the count of set bits of an integer" },
  ],
  code: python,
  commonChanges: [
    { name: "Largest instead of smallest", text: "Rank from the other end by using the total count minus the index." },
    { name: "Bit limit", text: "Cap the highest bit by stopping the search when the binomial count passes the limit." },
    { name: "Zero-based index", text: "If n is zero-based, skip the first subtraction of one." },
  ],
  patterns: [
    { name: "Count by binomials", text: "Numbers whose top set bit is below c number comb(c, i); this decides where each set bit goes." },
    { name: "Highest bit first", text: "Place bits from the highest remaining one down so each choice shrinks the rank." },
  ],
};
