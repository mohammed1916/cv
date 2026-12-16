import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Design",
  pattern: "Map of orders with an active flag",
  templateName: "design-map-heap",
  title: "Design order management system",
  similarProblems: [
    { number: 1797, title: "Design Authentication Manager", relation: "similar_to", pattern: "keep records by id and update or expire them by operation" },
    { number: 355, title: "Design Twitter", relation: "similar_to", pattern: "a class whose methods update and query records stored in maps" },
  ],
  code: python,
  commonChanges: [
    { name: "Faster price lookup", text: "Keep a map from (side, price) to a set of ids so a query does not scan every order." },
    { name: "Modify changes side", text: "Allow the side to change too; update the index entry for the old and the new side." },
    { name: "Cancel removes", text: "Delete the record on cancel instead of marking it inactive, which frees memory." },
  ],
  patterns: [
    { name: "Id to record", text: "A map from order id to its side, price and active flag handles add, modify and cancel in constant time." },
    { name: "Query filters", text: "A price query keeps only active orders of the asked side and price, sorted by id." },
  ],
};
