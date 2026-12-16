// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Convert to a day count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1185, title: "Day of the Week", relation: "similar_to", pattern: "count days from a fixed reference date" },
  { number: 1154, title: "Day of the Year", relation: "similar_to", pattern: "sum month lengths with a leap-year check" },
  { number: 1507, title: "Reformat Date", relation: "similar_to", pattern: "parse and rebuild date parts" },
];

export const template = {
  category: "Date Arithmetic",
  pattern: "Convert to a day count",
  templateName: "convert-to-a-day-count",
  title: "Number of Days Between Two Dates",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Unit", text: "Return weeks or months instead of days." },
    { name: "Reference date", text: "Use any fixed date as the origin." },
  ],
  patterns: [
    { name: "Leap-year rule", text: "Divisible by 4, except centuries unless by 400." },
    { name: "Subtract day numbers", text: "Two day counts from one origin differ by the gap." },
  ],
};
