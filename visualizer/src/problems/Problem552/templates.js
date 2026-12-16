// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic programming",
  pattern: "State machine counting",
  templateName: "state-machine-counting",
  title: "Student Attendance Record II",
  similarProblems: [
    { number: 551, title: "Student Attendance Record I", relation: 'similar_to', pattern: "state machine counting" },
    { number: 1220, title: "Count Vowels Permutation", relation: 'similar_to', pattern: "state machine counting" },
  ],
  code: python,
  commonChanges: [
    { name: "State", text: "Add states for new rules." },
    { name: "Modulo", text: "Reduce every sum by the modulus." },
  ],
  patterns: [
    { name: "Absent and late states", text: "There are six states from absent 0 or 1 and late streak 0 to 2." },
    { name: "Transition per day", text: "Each day moves ways between states." },
  ],
};
