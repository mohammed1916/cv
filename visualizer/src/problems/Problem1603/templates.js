// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Counter per category.
import { python } from './algorithm';

const SIMILAR = [
  { number: 146, title: "LRU Cache", relation: 'similar_to', pattern: "a class with simple state" },
  { number: 155, title: "Min Stack", relation: 'similar_to', pattern: "a small design with state" },
  { number: 705, title: "Design HashSet", relation: 'similar_to', pattern: "a simple data structure design" },
];

export const template = {
  category: "Design",
  pattern: "Counter per category",
  templateName: "counter-per-type",
  title: "Design Parking System",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Shared spots", text: "Let a larger car type use a smaller slot." },
    { name: "Release", text: "Add an operation that frees a slot." },
  ],
  patterns: [
    { name: "Constructor state", text: "Store the capacities when the object is made." },
    { name: "Constant time", text: "Each request is a single check." },
  ],
};
