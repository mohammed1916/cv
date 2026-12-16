// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 72, title: "Edit Distance", relation: "similar_to", pattern: "full edit distance with a table" },
  { number: 583, title: "Delete Operation for Two Strings", relation: "similar_to", pattern: "edit using deletions only" },
  { number: 125, title: "Valid Palindrome", relation: "similar_to", pattern: "compare from two pointers" },
];

export const template = {
  category: "Two pointers",
  pattern: "First mismatch",
  templateName: "one-edit-mismatch",
  title: "One Edit Distance",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Edit budget", text: "Allow k edits by switching to the full edit-distance table." },
    { name: "Which edits", text: "Remove the replace case to allow only inserts and deletes." },
  ],
  patterns: [
    { name: "Skip on length", text: "The longer string skips one letter; equal lengths replace one letter." },
    { name: "Early exit", text: "If lengths differ by more than one, the answer is no." },
  ],
};
