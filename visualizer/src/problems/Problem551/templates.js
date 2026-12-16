// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic programming",
  pattern: "Small state scan",
  templateName: "small-state-scan",
  title: "Student Attendance Record I",
  similarProblems: [
    { number: 552, title: "Student Attendance Record II", relation: 'similar_to', pattern: "small state scan" },
    { number: 91, title: "Decode Ways", relation: 'similar_to', pattern: "small state scan" },
  ],
  code: python,
  commonChanges: [
    { name: "Limits", text: "Change the limits for absent and late." },
    { name: "Counting", text: "See the second problem to count valid strings." },
  ],
  patterns: [
    { name: "Absent counter", text: "Count the A letters so far." },
    { name: "Late streak", text: "Reset the late streak on any non-late day." },
  ],
};
