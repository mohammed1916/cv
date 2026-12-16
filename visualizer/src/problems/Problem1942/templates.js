// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Process arrivals in time order and free chairs on departures.
import { python } from './algorithm';

const SIMILAR = [
  { number: 253, title: "Meeting Rooms II", relation: 'similar_to', pattern: "rooms taken and released over time" },
  { number: 1094, title: "Car Pooling", relation: 'similar_to', pattern: "sweep over arrival and leaving events" },
];

export const template = {
  category: "Heap and sweep",
  pattern: "Event sweep with a free-chair heap",
  templateName: "free-seat-heap",
  title: "Smallest free chair at arrival",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Largest instead of smallest", text: "Use a max heap of free chairs." },
    { name: "Count chairs", text: "Return the highest chair ever used for the room-count version." },
  ],
  patterns: [
    { name: "Sorted events", text: "Arrivals and leaving times are handled in time order." },
    { name: "Min heap of free seats", text: "The smallest free number is always on top." },
  ],
};
