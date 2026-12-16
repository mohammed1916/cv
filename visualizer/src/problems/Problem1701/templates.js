// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Running finish time.
import { python } from './algorithm';

const SIMILAR = [
  { number: 253, title: "Meeting Rooms II", relation: 'similar_to', pattern: "timeline simulation" },
  { number: 1834, title: "Single-Threaded CPU", relation: 'similar_to', pattern: "schedule by arrival" },
];

export const template = {
  category: "Simulation",
  pattern: "Running finish time",
  templateName: 'problem1701-main',
  title: "Average Waiting Time",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Order", text: "Pick shortest first for a different schedule." },
    { name: "Metric", text: "Average wait or total time." },
  ],
  patterns: [
    { name: "Max of arrival and free time", text: "Start time rule." },
    { name: "Wait equals finish minus arrival", text: "Per customer wait." },
  ],
};
