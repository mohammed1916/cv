// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1280, title: "Students and Examinations", relation: "similar_to", pattern: "combine every student with every required item" },
  { number: 1112, title: "Highest Grade For Each Student", relation: "similar_to", pattern: "filter and group student grades" },
];

export const template = {
  category: "SQL",
  pattern: "Required courses then check grades",
  templateName: "required-courses-grade-check",
  title: 'Find Top Scoring Students',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Grade rule", text: "Change the required grade from A to another letter or a minimum score." },
    { name: "Course scope", text: "Count only courses from a given semester or credit level." },
    { name: "Missing course", text: "A student with no enrollment for a required course must fail." },
  ],
  patterns: [
    { name: "Required pairs", text: "Pair each student with the courses of their own major." },
    { name: "Compare counts", text: "Count required courses and count courses with the passing grade; they must match." },
    { name: "Sorted ids", text: "Return the matching student ids in ascending order." },
  ],
};
