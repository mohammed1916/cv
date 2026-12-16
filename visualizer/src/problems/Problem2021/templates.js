// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sweep the lamp ends and track the running brightness.
import { python } from './algorithm';

const SIMILAR = [
  { number: 253, title: "Meeting Rooms II", relation: 'similar_to', pattern: "sweep over events" },
  { number: 1094, title: "Car Pooling", relation: 'similar_to', pattern: "running count over time" },
];

export const template = {
  category: "Sweep line",
  pattern: "Events by position",
  templateName: "lamp-sweep",
  title: "Brightest street position",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Largest position", text: "Break ties the other way." },
    { name: "Count", text: "Report the brightness." },
  ],
  patterns: [
    { name: "Start and end", text: "Each lamp adds two events." },
    { name: "Sorted events", text: "Process in position order." },
  ],
};
