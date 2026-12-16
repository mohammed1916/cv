// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 229, title: "Majority Element II", relation: "similar_to", pattern: "values above one third" },
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "a hash map count alternative" },
  { number: 75, title: "Sort Colors", relation: "similar_to", pattern: "count values in place" },
];

export const template = {
  category: "Voting",
  pattern: "Boyer-Moore vote",
  templateName: "boyer-moore-vote",
  title: "Majority Element",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Threshold", text: "For one third use two candidates and two counters." },
    { name: "Verify", text: "If a majority is not guaranteed, count the candidate in a second pass." },
  ],
  patterns: [
    { name: "Cancel pairs", text: "Different values cancel each other, so the majority survives." },
    { name: "Constant space", text: "Only the candidate and the counter are stored." },
  ],
};
