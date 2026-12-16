// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 274, title: "H-Index", relation: 'similar_to', pattern: "bucket counts replace sorting" },
  { number: 1122, title: "Relative Sort Array", relation: 'similar_to', pattern: "count occurrences by value" },
];

export const template = {
  category: "Counting",
  pattern: "Bucket by value",
  templateName: "friends-of-appropriate-ages",
  title: "Friends Of Appropriate Ages",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rule", text: "Change the validity rule for each pair of ages." },
    { name: "Bucket range", text: "Ages are small, so a fixed-size count array works." },
  ],
  patterns: [
    { name: "Count then combine", text: "Count people per age, then multiply counts for valid pairs." },
    { name: "Self pairs", text: "Remove same-person pairs when the rule allows equal ages." },
  ],
};
