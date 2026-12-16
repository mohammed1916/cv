// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash Table",
  pattern: "Remainder buckets",
  templateName: "problem1010-remainder-buckets",
  title: "Pairs of Songs With Total Durations Divisible by 60",
  similarProblems: [
    { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "look up a complement" },
    { number: 974, title: "Subarray Sums Divisible by K", relation: 'similar_to', pattern: "group by remainder" },
  ],
  code: python,
  commonChanges: [
    { name: "Modulus", text: "Change 60 to any other modulus." },
    { name: "Zero bucket", text: "Pair remainder 0 with 0, and 30 with 30." },
  ],
  patterns: [
    { name: "Count by remainder", text: "Count how many songs have each remainder." },
    { name: "Complement bucket", text: "A song pairs with the bucket (60 - r) % 60." },
  ],
};
