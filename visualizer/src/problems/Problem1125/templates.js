// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Bitmask DP",
  pattern: "Skill mask",
  templateName: "problem1125-skill-mask",
  title: "Smallest sufficient team",
  similarProblems: [
    { number: 691, title: "Stickers to Spell Word", relation: 'similar_to', pattern: "bitmask over needs" },
    { number: 1349, title: "Maximum Students Taking Exam", relation: 'similar_to', pattern: "bitmask state" },
  ],
  code: python,
  commonChanges: [
    { name: "Skills", text: "Encode each person as a mask." },
    { name: "Reconstruct", text: "Store the team with each mask." },
  ],
  patterns: [
    { name: "DP over masks", text: "dp of mask is the smallest team that covers the mask." },
    { name: "Transition", text: "Combine with each person." },
  ],
};
