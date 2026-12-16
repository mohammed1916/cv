// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Concurrency",
  pattern: "Shared state with a lock",
  templateName: "problem1279-main",
  title: "Traffic Light Controlled Intersection",
  similarProblems: [
    {
      "number": 1117,
      "title": "Building H2O",
      "relation": "similar_to",
      "pattern": "coordinate threads"
    },
    {
      "number": 1115,
      "title": "Print FooBar Alternately",
      "relation": "similar_to",
      "pattern": "thread ordering"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Fair switching", text: "Add a queue so waiting roads get turns." },
    { name: "Four directions", text: "Extend the state to track all four directions." },
  ],
  patterns: [
    { name: "Mutex around the light", text: "Only one car at a time may change or read the light." },
    { name: "Switch only when needed", text: "Change the light only when the arriving road is red." },
  ],
};
