// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Point inside interval count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 252, title: "Meeting Rooms", relation: 'similar_to', pattern: "intervals compared to each other" },
  { number: 253, title: "Meeting Rooms II", relation: 'similar_to', pattern: "counting overlapping intervals" },
  { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "ordered interval handling" },
];

export const template = {
  category: "Intervals",
  pattern: "Point inside interval count",
  templateName: "point-in-interval",
  title: "Number of Students Doing Homework at a Given Time",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Many queries", text: "Sort starts and ends to answer many queries by binary search." },
    { name: "Exclusive end", text: "Use a strict test for the end to treat intervals as half open." },
  ],
  patterns: [
    { name: "Inclusive test", text: "Start at most the query and end at least the query." },
    { name: "One pass", text: "A single loop counts the matches." },
  ],
};
