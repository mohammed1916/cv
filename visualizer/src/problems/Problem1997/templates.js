// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Simulate visits with a count of previous returns.
import { python } from './algorithm';

const SIMILAR = [
  { number: 70, title: "Climbing Stairs", relation: 'similar_to', pattern: "state from earlier states" },
  { number: 509, title: "Fibonacci Number", relation: 'similar_to', pattern: "recurrence on earlier values" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Days to reach each room",
  templateName: "room-day-dp",
  title: "First day all rooms are visited",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different rule", text: "Change nextVisit rule." },
    { name: "Modulo", text: "Take each value modulo the required prime." },
  ],
  patterns: [
    { name: "Return trip", text: "Each room is visited twice before moving on." },
    { name: "Prefix sums", text: "Sum days up to the room." },
  ],
};
