// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: overlap test.
import { python } from './algorithm'

const SIMILAR = [
  { number: 731, title: "My Calendar II", relation: 'similar_to', pattern: "same overlap test idea" },
  { number: 732, title: "My Calendar III", relation: 'similar_to', pattern: "same overlap test idea" },
];

export const template = {
  category: "Intervals",
  pattern: "Overlap test",
  templateName: "interval-overlap-check",
  title: "My Calendar I",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Overlap limit", text: "Allow up to a fixed number of simultaneous bookings instead of one." },
    { name: "Storage", text: "A sorted list with binary search speeds up the check." },
  ],
  patterns: [
    { name: "Overlap rule", text: "Reject when start is below another end and end is above its start." },
    { name: "Keep accepted only", text: "Refused bookings are never stored." },
  ],
};
