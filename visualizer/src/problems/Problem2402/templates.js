// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Two heaps simulation',
  templateName: 'approach-two-heaps-simulation',
  title: 'Meeting Rooms III',
  similarProblems: [
    { number: 253, title: "Meeting Rooms II", relation: "similar_to", pattern: "heap of room end times" },
    { number: 1882, title: "Process Tasks Using Servers", relation: "similar_to", pattern: "two heaps for free and busy resources" },
    { number: 2406, title: "Divide Intervals Into Minimum Number of Groups", relation: "similar_to", pattern: "overlap counting with a heap" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Lowest free index", text: "Break ties on the smaller room number using a heap of free rooms." },
    { name: "Delay vs wait", text: "If no room is free, the meeting starts when the earliest room frees." },
  ],
  patterns: [
    { name: "Two heaps", text: "One heap holds free rooms and one holds busy rooms by finish time." },
    { name: "Count per room", text: "Count meetings in each room and pick the highest count, lowest room on a tie." },
  ],
};
