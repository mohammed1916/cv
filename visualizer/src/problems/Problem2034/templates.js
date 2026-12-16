// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Keep the latest price for every timestamp and answer current, highest and lowest price queries.
import { python } from './algorithm';

const SIMILAR = [
  { number: 295, title: "Find Median from Data Stream", relation: 'similar_to', pattern: "keep a structure that answers extremes while values arrive" },
  { number: 981, title: "Time Based Key-Value Store", relation: 'similar_to', pattern: "values keyed by timestamp" },
  { number: 155, title: "Min Stack", relation: 'similar_to', pattern: "extremes available after each update" },
];

export const template = {
  category: "Design",
  pattern: "Map of timestamp to price",
  templateName: "stock-price-map",
  title: "Stock Price Fluctuation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Fast extremes", text: "Add a pair of heaps with lazy deletion so maximum and minimum avoid a full scan." },
    { name: "Different queries", text: "Swap the query methods while keeping the timestamp map the same." },
  ],
  patterns: [
    { name: "Overwrite by key", text: "A map makes a correction a single assignment." },
    { name: "Track a running best", text: "Store the newest key separately instead of searching for it." },
  ],
};
