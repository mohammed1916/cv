import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Hash Table",
  pattern: "Count, then first match",
  templateName: "first-unique-filter",
  title: "First unique even element",
  similarProblems: [
    { number: 387, title: "First Unique Character in a String", relation: "variation_of", pattern: "count every item, then scan for the first one that appears once" },
    { number: 2085, title: "Count Common Words With One Occurrence", relation: "similar_to", pattern: "frequency table with an exactly-once test" },
  ],
  code: python,
  commonChanges: [
    { name: "Odd values", text: "Change the parity test to find the first unique odd value." },
    { name: "Last instead of first", text: "Scan the array from the right to get the last unique even value." },
    { name: "Appears exactly m times", text: "Replace the count of one by m." },
  ],
  patterns: [
    { name: "Two passes", text: "The first pass counts, the second finds the first value that is even and counted once." },
    { name: "No match", text: "Return -1 when the scan ends without a hit." },
  ],
};
