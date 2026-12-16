// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Keep doubling a starting value while the doubled number appears in the list.
import { python } from './algorithm';

const SIMILAR = [
  { number: 217, title: "Contains Duplicate", relation: 'similar_to', pattern: "membership test with a set" },
  { number: 1346, title: "Check If N and Its Double Exist", relation: 'similar_to', pattern: "look up the double" },
  { number: 128, title: "Longest Consecutive Sequence", relation: 'similar_to', pattern: "follow a chain through a set" },
];

export const template = {
  category: "Hash set",
  pattern: "Set membership loop",
  templateName: "set-lookup-loop",
  title: "Keep Multiplying Found Values by Two",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different step", text: "Change the doubling to another operation." },
    { name: "Count steps", text: "Return how many times the value doubled." },
  ],
  patterns: [
    { name: "Build the set", text: "Put every number into a set first." },
    { name: "Loop until missing", text: "Repeat the update while the value is present." },
  ],
};
