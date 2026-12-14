// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Queue",
  pattern: "Two queues",
  templateName: "design-ride-sharing-system",
  title: "Design Ride Sharing System",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Two queues", text: "Match the front of the rider and driver queues, and remove a cancelled rider from the queue." },
  ],
};
