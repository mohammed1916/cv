// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: booking and overlap lists.
import { python } from './algorithm'

const SIMILAR = [
  { number: 729, title: "My Calendar I", relation: 'similar_to', pattern: "same booking and overlap lists idea" },
  { number: 732, title: "My Calendar III", relation: 'similar_to', pattern: "same booking and overlap lists idea" },
];

export const template = {
  category: "Intervals",
  pattern: "Booking and overlap lists",
  templateName: "double-booking-lists",
  title: "My Calendar II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Overlap depth", text: "Raise the allowed depth by tracking deeper overlap lists." },
    { name: "Difference map", text: "A sweep over start and end events gives the depth directly." },
  ],
  patterns: [
    { name: "Two lists", text: "Remember singles and doubles separately." },
    { name: "Test doubles first", text: "A hit on a double rejects the booking." },
  ],
};
