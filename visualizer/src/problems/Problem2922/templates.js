import { python as SOLUTION } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Database',
  pattern: 'Map brands per seller',
  templateName: 'approach-map-brands-per-seller',
  title: 'Market Analysis III',
  similarProblems: [
    { number: 1158, title: "Market Analysis I", relation: "similar_to", pattern: "join orders and users, then aggregate" },
    { number: 1159, title: "Market Analysis II", relation: "similar_to", pattern: "compare an order against the seller favorite brand" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Distinct brands", text: "Change the count threshold from two brands to any k by changing the HAVING clause." },
    { name: "Left join", text: "Use a left join if sellers with no orders must also be listed." },
  ],
  patterns: [
    { name: "Join brand", text: "Join each order to its item and brand before grouping." },
    { name: "Count distinct", text: "Count distinct brands per seller and keep those with two or more." },
  ],
};
