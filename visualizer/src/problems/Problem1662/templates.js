// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Dual cursor walk.
import { python } from './algorithm';

const SIMILAR = [
  { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "two pointers over text" },
  { number: 844, title: "Backspace String Compare", relation: 'similar_to', pattern: "compare two streams without building them" },
];

export const template = {
  category: "Two Pointers",
  pattern: "Dual cursor walk",
  templateName: 'problem1662-main',
  title: "Check If Two String Arrays are Equivalent",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Join first", text: "Join both lists and compare as a shortcut." },
    { name: "Streaming", text: "Walk with indices to use constant extra space." },
  ],
  patterns: [
    { name: "Chunk and char cursor", text: "Track which chunk and which character." },
    { name: "Lockstep compare", text: "Mismatch stops the walk." },
  ],
};
